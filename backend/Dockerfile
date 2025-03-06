FROM python:3.8-slim as backend

# Устанавливаем рабочую директорию
WORKDIR /app

# Устанавливаем зависимости
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Копируем код приложения
COPY backend/ .

# Запускаем приложение
CMD ["python", "app.py"]
