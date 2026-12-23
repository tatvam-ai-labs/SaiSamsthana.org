import { isLocal, siteUrl } from "@/lib/site-url";

/**
 * Stops the server on a bad setting instead of serving wrong addresses. This is
 * also what lets vault-run fall back to the previous values after a bad change.
 * Messages name the setting, never its value.
 */
export function checkConfig() {
  try {
    const url = siteUrl();
    if (process.env.NODE_ENV === "production" && isLocal(url)) {
      console.warn("config: SITE_URL points at localhost. Fine for a local test, wrong for a deployment.");
    }
  } catch (err) {
    console.error(`config: refusing to start. ${(err as Error).message}`);
    process.exit(1);
  }
}
