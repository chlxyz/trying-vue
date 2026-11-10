# --- Stage 1: Build the Vue application ---
FROM oven/bun:1-alpine AS builder

WORKDIR /app

# node is needed by the vue-tsc / npm-run-all2 binaries that "bun run build" spawns
RUN apk add --no-cache nodejs npm

# Copy dependency manifests first to leverage Docker layer caching
COPY package.json bun.lock ./

# Install dependencies strictly matching the lockfile
RUN bun install --frozen-lockfile

# Copy the rest of the application source code
COPY . .

# Build the production-ready static assets (Vite outputs to /app/dist)
RUN bun run build

# --- Stage 2: Serve the assets using Nginx ---
FROM nginx:1.27-alpine

# Remove the default vhost; nginx.conf below is the main config
RUN rm /etc/nginx/conf.d/default.conf

# nginx.conf is a full config (user/events/http), so it replaces the main file
COPY nginx.conf /etc/nginx/nginx.conf

# Copy compiled static assets from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
