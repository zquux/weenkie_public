# --- build stage ---
FROM node:20-alpine AS build
WORKDIR /app
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
# Turbopack build 
RUN pnpm build
# Keep only prod deps
RUN pnpm prune --prod

# --- runtime stage ---
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN adduser -D app && chown -R app:app /app
USER app

# Copy prod deps + build output
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY package.json ./

EXPOSE 3000
CMD ["pnpm","start","-p","3000"]
