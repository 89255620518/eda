FROM python:3.8-slim as backend

# Устанавливаем рабочую директорию
WORKDIR /app

# Устанавливаем зависимости
COPY ./backend/requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Копируем код приложения
COPY ./backend /app


# Запускаем приложение
CMD ["gunicorn", "tyteda.wsgi:application", "--bind", "0:8000"]
