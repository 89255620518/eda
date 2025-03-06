FROM node:19.8.1-alpine as frontend

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY frontend/package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальной код фронтенда
COPY frontend/ .

# Строим приложение
RUN npm run build

# Открываем порты
EXPOSE 3000

# Запускаем приложение
CMD ["npm", "start"]