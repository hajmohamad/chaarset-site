# Stage 1: Build Vite app
FROM node:20-alpine AS builder

WORKDIR /app

ARG BUILD_MODE=production

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build:${BUILD_MODE}

# Stage 2: Serve static files with Nginx
FROM nginx:1.27-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY deploy/nginx.docker.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
