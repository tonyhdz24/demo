FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# fake build output so nginx has something
RUN mkdir -p dist && echo "<h1>Frontend placeholder</h1>" > dist/index.html

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
