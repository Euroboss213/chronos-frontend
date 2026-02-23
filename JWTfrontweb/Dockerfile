# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Ensure bash + required build deps are installed
RUN apk add --no-cache bash python3 make g++ libc6-compat

COPY package*.json ./
RUN npm install    # use install instead of ci for compatibility
COPY . .
RUN npm run build

# Production stage: nginx serving static build
FROM nginx:1.25-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY frontend.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
