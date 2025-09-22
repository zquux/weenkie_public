# --- build stage ---
FROM node:20-alpine AS build
WORKDIR /app

# Enable pnpm
RUN corepack enable

# Copy manifests first for better caching
COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma

# Install deps (no node_modules from host)
RUN pnpm install --frozen-lockfile
# Generate Prisma client at build time
RUN pnpm dlx prisma generate

# Copy source & build
COPY . .
RUN pnpm build
# Keep only prod deps
RUN pnpm prune --prod

# --- runtime stage ---
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN adduser -D app && chown -R app:app /app
USER app

# Copy built artifacts and prod deps
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY package.json ./

EXPOSE 4200
# Run DB migrations (idempotent) then start
CMD sh -c "pnpm dlx prisma migrate deploy && node dist/main.js"
