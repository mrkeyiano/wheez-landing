# syntax=docker/dockerfile:1

# ---- build ----
FROM node:20-alpine AS build
WORKDIR /build

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Vite inlines these at build time.
ARG VITE_API_BASE_URL=""
ARG VITE_USE_MOCKS="true"
ARG VITE_DEMO_TOOLS="true"
ARG VITE_MOCK_LATENCY_MS="500"
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_USE_MOCKS=$VITE_USE_MOCKS \
    VITE_DEMO_TOOLS=$VITE_DEMO_TOOLS \
    VITE_MOCK_LATENCY_MS=$VITE_MOCK_LATENCY_MS

RUN npm run build

# ---- serve ----
FROM nginx:1.27-alpine

COPY deploy/nginx/site.conf /etc/nginx/snippets/wheez-site.conf
COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 deploy/nginx/40-wheez-ssl.sh /docker-entrypoint.d/40-wheez-ssl.sh
COPY --from=build /build/dist /usr/share/nginx/html

EXPOSE 80 443

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1
