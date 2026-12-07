FROM ghcr.io/pnpm/pnpm:12 AS base
RUN pnpm runtime set node 24 -g
RUN pnpm add -g turbo

# 2. Prune the monorepo to isolate dependencies for your specific app
FROM base AS pruner
WORKDIR /app
COPY . .
RUN turbo prune @beyond-canon/www --docker

# 4. Build the application
FROM base AS builder
WORKDIR /app
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=pruner /app/out/pnpm-workspace.yaml ./pnpm-workspace.yaml
# Install dependencies (utilizing pnpm cache mounts if possible)
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
# Copy full pruned source files and build configurations
COPY --from=pruner /app/out/full/ .
RUN pnpm build:www

# 5. Production image runner
FROM node:26-alpine AS runtime
ENV NODE_ENV production

# Copy over built assets (adjust paths based on your framework, e.g., Next.js standalone)
COPY --from=builder --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=builder --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=node:node /app/apps/web/public ./apps/web/public

ENV PORT 4130
EXPOSE 4130

USER node
CMD ["node", "apps/web/server.js"]
