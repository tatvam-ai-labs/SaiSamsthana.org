/**
 * The public address of this deployment, from SITE_URL (kept in Strongroom).
 *
 * Read it per request, never at build: the image is built without settings and
 * the same image serves every environment.
 */
export function siteUrl(): URL {
  const raw = process.env.SITE_URL?.trim();

  if (!raw) {
    // `next dev` works without any setup; a real server must be told its address.
    if (process.env.NODE_ENV === "development") {
      return new URL(`http://localhost:${process.env.PORT || 3000}`);
    }
    throw new Error("SITE_URL is missing or empty.");
  }

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("SITE_URL is not a valid address. Expected something like https://example.org");
  }
  if (url.protocol !== "https:" && !(url.protocol === "http:" && isLocal(url))) {
    throw new Error("SITE_URL must start with https:// (http:// is accepted only for localhost).");
  }
  if (url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL must be only the address, without a path, query or credentials.");
  }
  return url;
}

export function isLocal(url: URL): boolean {
  return ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
}
