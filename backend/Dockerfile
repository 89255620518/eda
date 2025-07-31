FROM python:3.8-slim

WORKDIR /app

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Копирование requirements и установка Python зависимостей
COPY requirements.txt /app
RUN pip3 install --upgrade pip && pip3 install -r ./requirements.txt --no-cache-dir

# Копирование кода приложения
COPY ./ /app

# Создание директории для статических файлов
RUN mkdir -p /app/backend_static

# Установка переменных окружения
ENV DJANGO_SETTINGS_MODULE=tyteda.settings
ENV PYTHONPATH=/app
ENV PYTHONUNBUFFERED=1

# Сборка статических файлов
RUN python manage.py collectstatic --noinput

# Открытие порта
EXPOSE 8000

# Запуск приложения
CMD ["gunicorn", "tyteda.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3"]