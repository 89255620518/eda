# Этап сборки
FROM node:19.8.1-alpine as build

WORKDIR /app

# Копирование package файлов
COPY package*.json ./

# Установка зависимостей (включая dev dependencies для сборки)
RUN npm ci

# Копирование исходного кода
COPY . .

# Сборка приложения
RUN npm run build

# Этап продакшена с nginx
FROM nginx:alpine

# Копирование собранного приложения
COPY --from=build /app/build /usr/share/nginx/html

# Копирование nginx конфигурации (если есть)
# COPY nginx.conf /etc/nginx/nginx.conf

# Открытие порта
EXPOSE 80

# Запуск nginx
CMD ["nginx", "-g", "daemon off;"]