# Stage 1 — build the static assets
FROM node:20 AS build
WORKDIR /app

# get build arg from Compose
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

COPY package*.json ./
RUN npm ci
COPY . .

# optional check
RUN echo "VITE_API_BASE_URL=$VITE_API_BASE_URL"

RUN npm run build

# Stage 2 — serve via nginx
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy built assets
COPY --from=build /app/dist .

# Replace default nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
