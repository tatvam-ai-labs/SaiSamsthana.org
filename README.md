# Shirdi Sai Samsthana website

Next.js site (App Router, npm, Node 20.9 or later; the Docker image uses Node 24).

## Local development

```bash
npm ci
npm run dev
```

`npm run dev` needs no settings. A production-mode run does need `SITE_URL`:

```bash
npm run build
npm start        # with SITE_URL=http://localhost:3000 in .env.local
```

`next start` prints a warning about `output: standalone`. It still works for a local check; the
Docker image runs the standalone server.

To take the settings from Strongroom instead, use a **Development** token only, never a
staging or production one. Copy `.env.example` to `.env.vault` (git-ignored, and not read by
Next.js itself), put the token in it, then:

```bash
node --env-file=.env.vault vendor/vault-loader/bin/vault-run.cjs -- npm run dev
```

## Settings

The hosting panel has **exactly two rows**, for every environment, both run-time only:

```
VAULT_URL=https://strongroom.taatvam.com
VAULT_TOKEN=vlt_<env>_…
```

Everything else comes from [Strongroom](https://strongroom.taatvam.com) when the container
starts, and is kept in memory only.

| Name | Where | Notes |
| --- | --- | --- |
| `SITE_URL` | Strongroom, required | Public address, `https://`, no path. Used for canonical links, `robots.txt` and the sitemap. `http://` is accepted only for localhost. |
| `NODE_ENV`, `PORT`, `HOSTNAME`, `NEXT_TELEMETRY_DISABLED` | `Dockerfile` | The same everywhere. Do **not** add them to Strongroom: the image would win. |

The server refuses to start when `SITE_URL` is missing or invalid. When a value changes in
Strongroom the app restarts by itself within about 30 seconds; if the new value stops it from
starting, it goes back to the previous values.

**Adding a setting:** add it in Strongroom, read it on the server per request (after
`await connection()`, or in a `force-dynamic` route), and add its name to `.env.example` and
the table above. Do not use `NEXT_PUBLIC_*` names or read settings in `next.config.ts`: both
are fixed at build time. If the browser needs a public value, pass it by name from a server
component.

## Docker

The image builds with no arguments and no settings (it needs internet access for npm and
Google Fonts):

```bash
docker build -t sai-samsthana .
docker run --rm -p 3000:3000 -e VAULT_URL -e VAULT_TOKEN sai-samsthana    # DEV token
docker run --rm -p 3000:3000 -e SITE_URL=http://localhost:3000 sai-samsthana    # no vault
```

Health check: `GET /api/health`. It answers 200 when the server is up.

## Deploying (Coolify)

Do staging first and test it. Only then production.

1. Strongroom: create the project, and set `SITE_URL` in Development, Staging and Production.
2. Strongroom: issue one token per deployment, labelled for example "sai-samsthana on coolify (prod)".
3. Coolify, app: Build Pack **Dockerfile**, port **3000**, health check path `/api/health`.
4. Coolify, Environment Variables: add `VAULT_URL` and `VAULT_TOKEN`, both with "Available at
   Buildtime" **unticked**. Delete every other row. Leave Preview Deployments empty.
   "Developer view" must show exactly two lines.
5. Deploy. The log must show `vault-run: 1 variable(s) for <project> (<env>)`, without
   "already set and kept". If that appears, a panel row or a Dockerfile `ENV` is overriding the vault.
6. Strongroom, project, Deployments: the app shows "watching for changes". Add the address it
   reads from to the environment's Server addresses.
7. Revoke tokens that are no longer used.

### One-off commands

The site has no migrations, seeds or admin scripts. If one is added, run it in the container's
terminal like this, so it gets the settings:

```bash
cd /app && node /app/vendor/vault-loader/bin/vault-run.cjs -- <command>
```

### Rollback

Put the previous rows back in the hosting panel (this app had none), remove `VAULT_TOKEN`, set
the previous build pack, and redeploy the previous commit.

To keep this version but bypass Strongroom in an emergency, remove `VAULT_TOKEN` and set
`SITE_URL` in the panel. Undo it afterwards.

## Vault loader

`vendor/vault-loader` is an unmodified copy of `packages/vault-loader` from
`tatvam-ai-labs/strong-room` at commit `1c72304`. Do not edit it here; copy a newer version over it.
