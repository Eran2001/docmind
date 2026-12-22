# The public site: prerendered at build time, then served as static files.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_SITE_URL
ARG VITE_APP_URL
ENV VITE_SITE_URL=$VITE_SITE_URL VITE_APP_URL=$VITE_APP_URL
RUN npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist/client /srv
EXPOSE 80
