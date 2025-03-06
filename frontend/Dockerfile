# Используем Node.js для сборки проекта
FROM node:19.8.1-alpine as build

WORKDIR /app

# Копируем локально сохранённые package*.json
COPY ./frontend/package*.json ./

# Устанавливаем зависимости, предполагаем, что у вас уже есть все необходимые пакеты локально
RUN npm install

# Копируем остальные файлы проекта
COPY ./frontend /app

# Строим проект
RUN npm run build

# Копируем собранные файлы в result_build
RUN cp -r build /app/result_build

# Устанавливаем команду для запуска фронтенда
CMD ["npm", "start"]
