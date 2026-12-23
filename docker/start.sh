#!/bin/sh
# Settings come from Strongroom (memory only); the host only gives VAULT_URL and VAULT_TOKEN.
# --watch restarts on change and falls back to the previous values if a change breaks the app.
# Without VAULT_TOKEN, settings come from the environment as before.
set -e
cd "$(dirname "$0")/.."

if [ -n "${VAULT_TOKEN:-}" ]; then
  # Safety net: an empty row (KEY=) would still beat the vault, so drop any that slipped in.
  for name in $(env | sed -n 's/^\([A-Za-z_][A-Za-z0-9_]*\)=$/\1/p'); do
    if [ -z "$(printenv "$name")" ]; then unset "$name"; fi
  done
  # Only the kind of token (dev, staging, prod), so the app can refuse localhost where it is wrong.
  case "$VAULT_TOKEN" in
    vlt_prod_*) export STRONGROOM_ENV=prod ;;
    vlt_staging_*) export STRONGROOM_ENV=staging ;;
    *) export STRONGROOM_ENV=dev ;;
  esac
  exec node vendor/vault-loader/bin/vault-run.cjs --watch -- \
    sh -c 'node docker/check-settings.mjs && exec node server.js'
fi
exec node server.js
