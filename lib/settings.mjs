/**
 * The app's settings, read from the environment when they are used and never at
 * build time. In a deployment they come from Strongroom (see docs/deployment.md).
 *
 * Plain JavaScript so that docker/check-settings.mjs applies the same rules
 * before the server starts.
 */

const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * The public address of this deployment, or the reason there is none.
 * Messages never contain the value.
 *
 * @param {Record<string, string | undefined>} [env]
 * @returns {{ url: URL, problem: null } | { url: null, problem: string }}
 */
export function readSiteUrl(env = process.env) {
  const raw = env.SITE_URL?.trim();
  if (!raw) return { url: null, problem: "SITE_URL is missing or empty" };
  if (!URL.canParse(raw)) {
    return { url: null, problem: "SITE_URL is not a full address (https://…)" };
  }

  const url = new URL(raw);
  const local = LOOPBACK.has(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    return { url: null, problem: "SITE_URL must start with https://" };
  }
  if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    return { url: null, problem: "SITE_URL must be the address only, with nothing after the domain" };
  }
  // Set by docker/start.sh from the kind of token in use.
  if (local && (env.STRONGROOM_ENV === "prod" || env.STRONGROOM_ENV === "staging")) {
    return { url: null, problem: `SITE_URL must not be localhost in ${env.STRONGROOM_ENV}` };
  }
  return { url, problem: null };
}
