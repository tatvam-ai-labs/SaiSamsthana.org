# Deployment

The app runs as a Docker image. **The hosting panel (Coolify) has exactly two
rows**, both runtime only:

```
VAULT_URL=https://strongroom.taatvam.com
VAULT_TOKEN=vlt_<env>_…
```

Everything else comes from Strongroom when the container starts, and stays in
memory. The image is built with no settings at all, so the same image works in
every environment. The build does need internet access: npm packages and the
Google Fonts files are downloaded then.

## Settings

| Name | Where | dev | staging | prod |
| --- | --- | --- | --- | --- |
| `SITE_URL` | Strongroom | required | required | required |
| `NODE_ENV`, `PORT`, `HOSTNAME`, `NEXT_TELEMETRY_DISABLED` | Dockerfile | – | – | – |

`SITE_URL` is the public address, with nothing after the domain. It is used for
canonical links, `robots.txt` and `sitemap.xml`. The app refuses to start from
Strongroom when it is missing, is not `https://` (plain `http://` is accepted only
for localhost), has a path, or is localhost with a staging or prod token.

Do not add the Dockerfile names to Strongroom: the image's value would win.

## How it starts

`docker/start.sh` runs the vault loader (`vendor/vault-loader`, an unmodified
copy from Strongroom), which checks the settings and starts the server. It looks
for changes every 30 seconds and restarts the server when a value changes. If the
new values stop the app from starting, it goes back to the previous ones.

`GET /api/health` answers 200 while the server is up. The image's health check
uses it.

## Setting up (project owner)

1. Strongroom → Projects → New project. Set up dev, staging and prod.
2. Add `SITE_URL` to each environment.
3. Issue one token per deployment with a clear label, such as
   "sai-samsthana on coolify (prod)", with an expiry date where possible.
4. Coolify, staging first: set the build pack to **Dockerfile** and the port to
   **3000**, then deploy this code.
5. Environment Variables: add `VAULT_URL` and `VAULT_TOKEN` with "Available at
   Buildtime" unticked. Delete every other row. Leave Preview Deployments empty.
   "Developer view" must show exactly two lines. Redeploy.
6. The deploy log must say `vault-run: 1 variable(s) for <project> (<env>)`,
   without "already set and kept".
7. Strongroom → the project → Deployments shows "watching for changes" and the
   address it reads from. Add that address to the environment's Server addresses.
8. Check canonical links, `/robots.txt` and `/sitemap.xml` for the real domain, and
   that `http://` redirects to `https://`. Then do the same for production.
9. Revoke tokens that are no longer used, and turn on two-step sign-in for every
   Strongroom admin.

## One-off commands

The app has none today (no database, migrations or admin accounts). If one is
added, run it in the container's terminal like this:

```bash
cd /app && node vendor/vault-loader/bin/vault-run.cjs -- <command>
```

## Running it locally

`npm run dev` needs no settings. Without `SITE_URL`, canonical links and the
sitemap entries are left out rather than given a wrong address.

To use the dev environment's values, set `VAULT_URL` and a **dev** token in your
shell and run `node vendor/vault-loader/bin/vault-pull.cjs`. It writes
`.env.local`, which Git and Docker ignore. Never use a staging or prod token on
your own machine.

To run the image, with the same two variables set in your shell:

```bash
docker build -t sai-samsthana .
docker run --rm -p 3000:3000 -e VAULT_URL -e VAULT_TOKEN sai-samsthana
```

## Rollback

Put the previous rows back in Coolify (this app had none in its code), remove
`VAULT_TOKEN`, restore the previous build pack, and redeploy the previous commit.
