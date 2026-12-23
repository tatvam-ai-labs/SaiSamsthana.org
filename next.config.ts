import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Image assets are stored locally under /public, so no remote patterns are
     required. */

  /* The Docker build sets this in its builder stage (a build switch, not a
     setting) to get a self-contained server. `npm start` works as before. */
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
