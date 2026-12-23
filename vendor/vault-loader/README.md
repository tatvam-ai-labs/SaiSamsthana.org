# @strongroom/vault-loader

Loads a project's environment variables from Strongroom when it starts. No
dependencies, Node 18 or later.

A project keeps exactly two lines in its `.env`:

```
VAULT_URL=https://vault.example.com
VAULT_TOKEN=vlt_prod_…
```

Everything else comes from the vault, into `process.env`, in memory only.

## Use

Early, before anything reads configuration:

```js
// server.js (ESM)
import { loadSecrets } from '@strongroom/vault-loader';

await loadSecrets();
// …start the app as usual
```

```js
// CommonJS
const { loadSecrets } = require('@strongroom/vault-loader');

loadSecrets().then(() => require('./app'));
```

Or wrap the start command, which works for anything that reads its
configuration before your own code runs — `next start`, a worker, a program
not written in JavaScript:

```bash
vault-run -- node server.js
vault-run -- next start
```

`vault-run` removes `VAULT_TOKEN` from the child's environment, since the child
has its values and has no need to fetch them again. Pass `--keep-token` if it
does.

A variable already set in the environment wins, as with dotenv. Pass
`{ override: true }` (or `vault-run --override`) to let the vault win instead.

### Restart when a value changes

```bash
vault-run --watch -- node server.js        # checks every 30 s
vault-run --watch=60 -- node server.js
vault-run --watch --settle=120 -- node server.js   # a slow start: allow 120 s before a change counts as good
```

It polls a fingerprint of names and versions — no values, and nothing written
to the audit log per check — and when it changes, loads the new values, stops
the service and everything it started (SIGTERM, then SIGKILL after ten
seconds) and starts it again. If the new values cannot be loaded, the running
service is left alone.

If the service then fails — exits with an error or a signal — within the
settling time (`--settle`, default 60 s), the new values are taken to be
wrong: it is started again with the values it ran with before, and vault-run
says so on stderr. That change is not retried; the next change in the vault is
loaded as usual. So a value the service refuses costs a restart, not the
service. Correct the value in the vault and the fix goes live by itself. The
first start has no earlier values to fall back on and fails as before, which
is what a deployment's health check should see.

### Local development

```bash
vault-pull                     # writes .env.local from a dev token
vault-pull --out .env.dev
vault-pull --allow-staging     # a staging token too
```

The file is owner-only and the command warns when git would not ignore it. A
production token is refused whatever the flags: production runs from the
vault, never from a copy on someone's laptop.

### GitHub Actions

Store the token as an encrypted secret, then:

```yaml
- uses: ./packages/vault-loader        # or wherever this directory lives
  with:
    vault-url: https://vault.example.com
    vault-token: ${{ secrets.VAULT_TOKEN }}
- run: npm test                        # sees the variables
```

Every value is masked in the job log before it is exported, and multi-line
values are written in a form a value cannot break out of. Prefer a token
limited to your runners' addresses, or to a self-hosted runner's.

### Docker

```dockerfile
COPY packages/vault-loader /opt/vault-loader
ENTRYPOINT ["node", "/opt/vault-loader/bin/vault-run.cjs", "--"]
CMD ["node", "server.js"]
```

Pass `VAULT_URL` and `VAULT_TOKEN` at run time — `docker run -e`, a
Kubernetes secret, or a Compose `env_file` that is not committed — never in the
image. The values exist only in the running container's memory.

`loadSecrets()` returns the names it set and the names it left alone — never
values.

## Shared sets

Values several applications use — the SMTP account, the shared database host
— can live in a **shared set** in Strongroom, and an application can be
linked to any number of them. The loader then receives the set's values
alongside the project's own, each under the set's own key wrapped for this
token, and opens them the same way. Nothing changes in the project: the same
two lines, the same call.

Shared sets are applied first, in the order they were linked, and the
project's own values last — so on a name both define, **the project's value
wins**. The result says what came from where:

```js
const { loaded, shared } = await loadSecrets();
// shared: [{ project: 'shared-infra', names: ['SMTP_HOST', 'SMTP_PASSWORD'] }]
```

`vault-run` prints the sets it loaded from, by name, on stderr.

## In a pnpm workspace

Copy this directory into the workspace — `packages/vault-loader` — and add it
to each app:

```json
"dependencies": { "@strongroom/vault-loader": "workspace:*" }
```

Every app then imports the same copy.

## What it does with the token

The token never leaves the machine. Two keys are derived from it with HKDF:

- an **auth key**, sent as `Authorization: Bearer …`. The vault stores only its
  SHA-256, so its database holds nothing that authenticates.
- a **wrap key**, which never leaves this process. It opens the environment
  key the vault sends back, and that opens each value.

So the vault server relays ciphertext it cannot read, even while serving it,
and a stolen copy of its database is useless. Sending the token itself is
refused: the server answers 400 rather than accept the half that decrypts.

Plain `http://` is refused except to `localhost`.

## Keep the token on the server

Only server-side code may hold a token. Anything bundled into a browser
build — every `VITE_*` and `NEXT_PUBLIC_*` variable — is public. A React
frontend calls your own backend, and the backend uses the secret.

Add `.env` to `.gitignore`. If a value was ever committed to Git, change it at
its source as well as here: the history still has it.

## When it fails

Errors say what went wrong without repeating the token or any value:

| Message mentions | Meaning |
| --- | --- |
| refused VAULT_TOKEN | revoked, expired, or never issued |
| rate-limiting | too many fetches; a crash loop, usually |
| predates a key rotation | issue a new token |
| failed to decrypt | the token is for another project, or a value was altered |
| answered for dev | the vault answered for a different environment than the token names; refused |

Network errors and 5xx responses are retried twice, with backoff. A 401 is not.
