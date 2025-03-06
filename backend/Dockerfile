# Используем Python для бэкенда
FROM python:3.8-slim

WORKDIR /app

# Копируем локально сохранённый requirements.txt
COPY ./backend/requirements.txt /app/

# Устанавливаем зависимости для Python
RUN pip3 install --upgrade pip && pip3 install -r ./requirements.txt --no-cache-dir

# Копируем весь бэкенд проект
COPY ./backend /app

# Устанавливаем команду для запуска backend (например, Gunicorn для Django)
CMD ["gunicorn", "tyteda.wsgi:application", "--bind", "0:8000"]
