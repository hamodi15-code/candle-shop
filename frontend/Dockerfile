# ---- Build ----
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- Serve with Nginx ----
FROM nginx:1.27-alpine
# אם זה Vite, תיקיית ה-build היא dist
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
