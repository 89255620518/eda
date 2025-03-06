FROM python:3.8-slim

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем локально установленные зависимости
COPY ./venv/lib/python3.8/site-packages /usr/local/lib/python3.8/site-packages

# Копируем остальные файлы
COPY . .

# Запускаем приложение
CMD ["python", "app.py"]
