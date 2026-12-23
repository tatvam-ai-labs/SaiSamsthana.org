// Runs before the server when settings come from Strongroom. Failing here stops a
// deployment with a missing or wrong value, and lets vault-run go back to the
// previous values after a bad change. Prints names, never values.
import { readSiteUrl } from "../lib/settings.mjs";

const { problem } = readSiteUrl();
if (problem) {
  console.error(`settings: ${problem}. Correct it in Strongroom.`);
  process.exit(1);
}
console.error("settings: OK");
