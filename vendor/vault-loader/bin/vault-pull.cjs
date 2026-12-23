#!/usr/bin/env node
'use strict';

/**
 * Write a project's development variables to a local file, for working on it.
 *
 *   vault-pull                       writes .env.local
 *   vault-pull --out .env.dev        somewhere else
 *   vault-pull --allow-staging       a staging token too
 *
 * Refuses a production token, whatever the flags. A developer's laptop holding
 * production values in a file is exactly the situation the vault exists to
 * end; production runs from the vault, never from a pulled copy.
 *
 * The file is written owner-only (0600) and the command warns when git would
 * not ignore it. Values are never printed.
 */

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const { fetchSecrets } = require('../index.cjs');

const args = process.argv.slice(2);
if (args.includes('--help')) {
  console.error('Usage: vault-pull [--out <file>] [--allow-staging]');
  process.exit(0);
}
const outIndex = args.indexOf('--out');
const out = path.resolve(outIndex === -1 ? '.env.local' : args[outIndex + 1] ?? '.env.local');
const allowed = new Set(['dev', ...(args.includes('--allow-staging') ? ['staging'] : [])]);

/** Quote a value so dotenv reads it back exactly, newlines included. */
function quote(value) {
  if (/^[A-Za-z0-9_./:@%+-]*$/.test(value)) return value;
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\r')}"`;
}

function gitIgnores(file) {
  try {
    execFileSync('git', ['check-ignore', '-q', file], { stdio: 'ignore' });
    return true;
  } catch (err) {
    // Exit 1 means "not ignored"; anything else (no git, not a repo) means we
    // cannot tell, which is reported the same way — as something to check.
    return false;
  }
}

async function main() {
  const { project, environment, values } = await fetchSecrets();
  if (!allowed.has(environment)) {
    throw new Error(
      environment === 'prod'
        ? 'This is a production token. vault-pull never writes production values to a file — run production from the vault.'
        : `This is a ${environment} token. Pass --allow-staging to write staging values locally.`,
    );
  }

  const lines = [
    `# Written by vault-pull for ${project} (${environment}) on ${new Date().toISOString()}.`,
    '# Local development only. Do not commit; pull again to refresh.',
    ...Object.entries(values)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, value]) => `${name}=${quote(value)}`),
    '',
  ];
  fs.writeFileSync(out, lines.join('\n'), { mode: 0o600 });
  // writeFileSync's mode applies only on creation; tighten an existing file too.
  fs.chmodSync(out, 0o600);

  console.error(`vault-pull: wrote ${Object.keys(values).length} variable(s) for ${project} (${environment}) to ${out}`);
  if (!gitIgnores(out)) {
    console.error(`vault-pull: WARNING — git does not ignore ${path.basename(out)}. Add it to .gitignore before committing anything.`);
  }
}

// exitCode rather than exit(): exiting while a fetch socket is still closing
// trips a libuv assertion on Windows and hides the message above it.
main().catch((err) => {
  console.error(`vault-pull: ${err.message}`);
  process.exitCode = 1;
});
