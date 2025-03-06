# Используем образ Node.js с Alpine
FROM node:19.8.1-alpine as build

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем локально установленные зависимости
COPY node_modules ./node_modules

# Копируем остальной код
COPY . .

# Строим приложение
RUN npm run build

# Открываем порты
EXPOSE 3000

# Запускаем приложение
CMD ["npm", "start"]
