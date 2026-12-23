# Builds with no build arguments and no settings: everything that differs between
# environments is read from Strongroom when the container starts (docker/start.sh).

FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Needs internet access: next/font downloads the Google fonts into the build.
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app

# Image constants: the same everywhere and not secret. Do NOT add them to Strongroom,
# and add nothing here that differs between environments: a value set here wins over the vault.
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY vendor ./vendor
COPY docker/start.sh ./docker/start.sh

# The app files stay read-only to the app; only the image cache is writable.
RUN mkdir -p .next/cache && chown -R node:node .next/cache
USER node

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:3000/api/health || exit 1

CMD ["sh", "/app/docker/start.sh"]
