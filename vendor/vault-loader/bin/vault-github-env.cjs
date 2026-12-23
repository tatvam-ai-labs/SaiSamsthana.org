#!/usr/bin/env node
'use strict';

/**
 * Load a project's variables into a GitHub Actions job.
 *
 * Used by action.yml. Each value is registered as a mask first, so it is
 * redacted from the job log if anything prints it, then appended to the
 * GITHUB_ENV file so later steps see it as an environment variable.
 *
 * Multi-line values use GitHub's heredoc form with a random delimiter, so a
 * value cannot end the block early and inject variables of its own.
 *
 * Some names are not loaded at all. A variable in GITHUB_ENV applies to every
 * later step of the job, and these change what those steps execute rather than
 * what they read: BASH_ENV is sourced by every `run:` step, LD_PRELOAD loads a
 * library into every process, and so on. Anyone who can edit the project's
 * variables could otherwise run code in the CI job, beside its other secrets
 * and its deploy credentials (security review 2026-12-21). Such a name is
 * skipped with a warning; set it in the workflow file if it is really wanted.
 */

const crypto = require('node:crypto');
const fs = require('node:fs');

const { fetchSecrets } = require('../index.cjs');

const EXECUTION_NAMES = new Set([
  'BASH_ENV', 'ENV', 'SHELLOPTS', 'BASHOPTS', 'PROMPT_COMMAND', 'PS4', 'IFS', 'CDPATH',
  'PATH', 'HOME',
  'LD_PRELOAD', 'LD_LIBRARY_PATH', 'LD_AUDIT',
  'NODE_OPTIONS', 'NODE_PATH', 'NODE_EXTRA_CA_CERTS',
  'PYTHONSTARTUP', 'PYTHONPATH', 'PYTHONHOME', 'PYTHONINSPECT',
  'PERL5OPT', 'PERL5LIB', 'PERLLIB', 'RUBYOPT', 'RUBYLIB',
  'JAVA_TOOL_OPTIONS', '_JAVA_OPTIONS', 'JDK_JAVA_OPTIONS', 'MAVEN_OPTS', 'GRADLE_OPTS',
  'GIT_SSH', 'GIT_SSH_COMMAND', 'GIT_ASKPASS', 'GIT_EXEC_PATH', 'GIT_EXTERNAL_DIFF', 'GIT_PROXY_COMMAND',
  'SSH_ASKPASS', 'EDITOR', 'VISUAL', 'PAGER',
  'NPM_CONFIG_SCRIPT_SHELL', 'NPM_CONFIG_NODE_OPTIONS', 'NPM_CONFIG_USERCONFIG', 'NPM_CONFIG_GLOBALCONFIG',
]);
const EXECUTION_PREFIXES = ['DYLD_', 'LD_', 'GITHUB_', 'RUNNER_', 'ACTIONS_', 'GIT_CONFIG', 'BASH_FUNC_'];

/** True for a name that would change what later steps run, not what they read. */
function changesExecution(name) {
  const upper = name.toUpperCase();
  return EXECUTION_NAMES.has(upper) || EXECUTION_PREFIXES.some((p) => upper.startsWith(p));
}

async function main() {
  const envFile = process.env.GITHUB_ENV;
  if (!envFile) throw new Error('GITHUB_ENV is not set — this runs inside a GitHub Actions job.');

  const { project, environment, values } = await fetchSecrets();
  let loaded = 0;
  for (const [name, value] of Object.entries(values)) {
    for (const line of value.split(/\r?\n/)) {
      if (line.trim()) process.stdout.write(`::add-mask::${line}\n`);
    }
    // Masked even when skipped: the value is still a secret.
    if (changesExecution(name)) {
      console.log(`::warning::vault: ${name} was not loaded — it would change what later steps execute. Set it in the workflow file if it is needed.`);
      continue;
    }
    const delimiter = `vault_${crypto.randomBytes(16).toString('hex')}`;
    fs.appendFileSync(envFile, `${name}<<${delimiter}\n${value}\n${delimiter}\n`);
    loaded += 1;
  }
  console.log(`Loaded ${loaded} variable(s) for ${project} (${environment}).`);
}

// exitCode rather than exit(): exiting while a fetch socket is still closing
// trips a libuv assertion on Windows and hides the message above it.
main().catch((err) => {
  console.log(`::error::vault: ${err.message}`);
  process.exitCode = 1;
});

