#!/usr/bin/env node
'use strict';

/**
 * Run a command with the vault's variables in its environment.
 *
 *   vault-run -- node server.js
 *   vault-run -- next start
 *   vault-run --override -- npm run worker
 *   vault-run --watch -- node server.js        restart when a value changes
 *   vault-run --watch=60 -- node server.js     check every 60 s (default 30)
 *
 * For anything that reads configuration before your own code can run — a
 * framework's start command, a CommonJS app without top-level await, a program
 * not written in JavaScript at all.
 *
 * VAULT_TOKEN is removed from the child's environment unless --keep-token is
 * given: the child has its values and has no reason to hold the means of
 * fetching them again.
 *
 * --watch polls a fingerprint of names and versions — no values — and on a
 * change stops the child (SIGTERM, then SIGKILL after ten seconds), loads the
 * new values and starts it again. A failed check is reported and retried; it
 * never stops a running child.
 *
 * If the restarted child then fails (exits with an error or a signal) within
 * the settling time, --settle=seconds (default 60), the new values are taken
 * to be wrong: the child is started again with the values it ran with before,
 * and the change is not retried until the vault changes again. A wrong value
 * in the vault then costs a restart, not the site. The first start has no
 * earlier values to fall back on and fails as before.
 */

const { execFileSync, spawn, spawnSync } = require('node:child_process');
const { readdirSync, readFileSync } = require('node:fs');

const { checkVersion, loadSecrets } = require('../index.cjs');

const args = process.argv.slice(2);
const dash = args.indexOf('--');
const flags = dash === -1 ? [] : args.slice(0, dash);
const command = dash === -1 ? args : args.slice(dash + 1);

if (command.length === 0 || flags.includes('--help')) {
  console.error('Usage: vault-run [--override] [--keep-token] [--watch[=seconds]] [--settle=seconds] -- <command> [args...]');
  process.exit(command.length === 0 ? 2 : 0);
}

const watchFlag = flags.find((f) => f === '--watch' || f.startsWith('--watch='));
const watchSeconds = watchFlag ? Math.max(10, Number(watchFlag.split('=')[1] ?? 30) || 30) : 0;
const settleFlag = flags.find((f) => f.startsWith('--settle='));
const settleSeconds = settleFlag ? Math.max(1, Number(settleFlag.split('=')[1]) || 60) : 60;

/**
 * Quote each argument the way Windows programs parse their command line:
 * double quotes around anything unusual, backslashes doubled where they
 * precede a quote. Inside quotes cmd.exe treats & | < > as literal; it still
 * expands %VAR%, which is the one thing to avoid in arguments here.
 */
function windowsCommandLine(argv) {
  return argv
    .map((a) =>
      /^[A-Za-z0-9_\-+=:,./\\@]+$/.test(a)
        ? a
        : `"${a.replace(/(\\*)"/g, '$1$1\\"').replace(/(\\+)$/, '$1$1')}"`,
    )
    .join(' ');
}

async function environment() {
  // A prototype-free copy, so every name the vault sends becomes an ordinary
  // key; a spread literal would swallow one called __proto__.
  const env = Object.assign(Object.create(null), process.env);
  const result = await loadSecrets({ target: env, override: flags.includes('--override') });
  if (!flags.includes('--keep-token')) delete env.VAULT_TOKEN;
  // Names and counts only, on stderr so it stays out of a program's output.
  const sharedNote = (result.shared ?? []).length
    ? `, including shared set(s) ${result.shared.map((s) => s.project).join(', ')}`
    : '';
  console.error(
    `vault-run: ${result.loaded.length} variable(s) for ${result.project} (${result.environment})${sharedNote}` +
      (result.kept.length ? `, ${result.kept.length} already set and kept` : ''),
  );
  return env;
}

function start(env) {
  // Windows resolves npm, npx and next through .cmd shims, which Node will only
  // start through a shell. A shell joins its arguments without quoting them, so
  // the command line is built here, quoted, as one string.
  return process.platform === 'win32'
    ? spawn(windowsCommandLine(command), { env, stdio: 'inherit', shell: true })
    : spawn(command[0], command.slice(1), { env, stdio: 'inherit' });
}

/**
 * Every process started below `root`, from one snapshot of the process table:
 * /proc on Linux, `ps` elsewhere. Taken before anything is signalled, because a
 * process whose parent has gone is re-parented and can no longer be traced.
 * Empty when the table cannot be read.
 */
function descendants(root) {
  const parentOf = new Map();
  try {
    if (process.platform === 'linux') {
      for (const name of readdirSync('/proc')) {
        if (!/^\d+$/.test(name)) continue;
        try {
          // "pid (command) state ppid …": the command may hold spaces and parentheses.
          const stat = readFileSync(`/proc/${name}/stat`, 'utf8');
          parentOf.set(Number(name), Number(stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1]));
        } catch {
          // Exited while the table was read.
        }
      }
    } else {
      for (const line of execFileSync('ps', ['-A', '-o', 'pid=,ppid='], { encoding: 'utf8' }).split('\n')) {
        const [pid, ppid] = line.trim().split(/\s+/).map(Number);
        if (pid) parentOf.set(pid, ppid);
      }
    }
  } catch {
    return [];
  }
  const found = [];
  const queue = [root];
  while (queue.length > 0) {
    const parent = queue.shift();
    for (const [pid, ppid] of parentOf) {
      if (ppid === parent && !found.includes(pid)) {
        found.push(pid);
        queue.push(pid);
      }
    }
  }
  return found;
}

/** Whether a process still runs. A zombie, finished but not yet collected, does not. */
function alive(pid) {
  try {
    process.kill(pid, 0);
  } catch (err) {
    return err.code === 'EPERM';
  }
  if (process.platform === 'linux') {
    try {
      const stat = readFileSync(`/proc/${pid}/stat`, 'utf8');
      return stat.slice(stat.lastIndexOf(')') + 2, stat.lastIndexOf(')') + 3) !== 'Z';
    } catch {
      return false;
    }
  }
  return true;
}

function signalAll(pids, signal) {
  for (const pid of pids) {
    try {
      process.kill(pid, signal);
    } catch {
      // Already gone.
    }
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Stops the command and everything it started, and resolves once they are
 * gone. Signalling only the direct child is not enough: when it is a shell or
 * a launcher (`sh -c "migrate && start"` without exec, `npm start`, and on
 * Windows always cmd.exe), the program under it never hears the signal, keeps
 * running with the old values and holds its port, so the restarted copy fails
 * with EADDRINUSE.
 */
async function stop(child) {
  const exited = new Promise((resolve) => {
    if (child.exitCode !== null || child.signalCode !== null) resolve();
    else child.once('exit', resolve);
  });
  if (process.platform === 'win32') {
    // A console program cannot be asked to stop on Windows (kill() terminates it
    // outright, as SIGKILL would); end the whole tree the same way.
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
    await exited;
    return;
  }
  const tree = [child.pid, ...descendants(child.pid)];
  signalAll(tree, 'SIGTERM');
  const deadline = Date.now() + 10_000;
  while (tree.some(alive) && Date.now() < deadline) await sleep(100);
  signalAll(tree.filter(alive), 'SIGKILL');
  await exited;
}

async function main() {
  let env = await environment();
  let child = start(env);
  let restarting = false;
  let shuttingDown = false;
  // While a child started with changed values is settling: the values it replaced, to fall back on.
  let trial = null;

  const onExit = (code, signal) => {
    if (restarting) return;
    if (trial && !shuttingDown && (signal || code !== 0)) {
      // The changed values stopped the command from running: go back to the ones that worked.
      const { previous } = trial;
      clearTimeout(trial.timer);
      trial = null;
      console.error(
        `vault-run: the command failed (${signal ?? `exit code ${code}`}) within ${settleSeconds} s of loading the changed values; ` +
          'starting it again with the previous values. Correct the value in the vault: the next change is loaded as usual.',
      );
      env = previous;
      child = start(env);
      child.on('exit', onExit);
      return;
    }
    if (signal) process.kill(process.pid, signal);
    else process.exit(code ?? 1);
  };
  child.on('exit', onExit);

  // Passed to everything the command started, for the same reason as stop().
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.on(signal, () => {
      shuttingDown = true;
      if (process.platform === 'win32') child.kill(signal);
      else signalAll([child.pid, ...descendants(child.pid)], signal);
    });
  }

  if (!watchSeconds) return;

  let fingerprint = await checkVersion().catch(() => null);
  setInterval(async () => {
    if (restarting) return;
    let next;
    try {
      next = await checkVersion({ retries: 0 });
    } catch (err) {
      console.error(`vault-run: change check failed, will retry — ${err.message}`);
      return;
    }
    if (fingerprint === null) {
      fingerprint = next;
      return;
    }
    if (next === fingerprint) return;

    console.error('vault-run: configuration changed — restarting');
    restarting = true;
    try {
      const changed = await environment();
      await stop(child);
      // A change while the last one is still settling falls back to the values that last settled.
      const previous = trial ? trial.previous : env;
      if (trial) clearTimeout(trial.timer);
      env = changed;
      child = start(env);
      child.on('exit', onExit);
      trial = { previous, timer: setTimeout(() => (trial = null), settleSeconds * 1000) };
      trial.timer.unref?.();
      // Recorded even if these values fail: the same broken change is not retried, the next one is.
      fingerprint = next;
    } catch (err) {
      // Keep the running child rather than stop it for values we cannot load.
      console.error(`vault-run: could not load the new values, keeping the running process — ${err.message}`);
    } finally {
      restarting = false;
    }
  }, watchSeconds * 1000).unref?.();
}

// exitCode rather than exit(): exiting while a fetch socket is still closing
// trips a libuv assertion on Windows and hides the message above it.
main().catch((err) => {
  console.error(`vault-run: ${err.message}`);
  process.exitCode = 1;
});
