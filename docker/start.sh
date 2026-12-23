#!/bin/sh
# Settings come from Strongroom (memory only); the host only gives VAULT_URL and VAULT_TOKEN.
# --watch restarts on change and falls back to the previous values if a change breaks the app.
# Without VAULT_TOKEN (local use, rollback), settings come from the environment.
set -e
cd "$(dirname "$0")/.."
run='exec node server.js'
if [ -n "${VAULT_TOKEN:-}" ]; then
  # Safety net: an empty row (KEY=) would still beat the vault, so drop any that slipped in.
  for name in $(env | sed -n 's/^\([A-Za-z_][A-Za-z0-9_]*\)=$/\1/p'); do
    if [ -z "$(printenv "$name")" ]; then unset "$name"; fi
  done
  exec node vendor/vault-loader/bin/vault-run.cjs --watch -- sh -c "$run"
fi
exec sh -c "$run"
