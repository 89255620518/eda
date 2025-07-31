# 🚀 Инструкция по деплою Tyteda

## Предварительные требования

- Docker и Docker Compose установлены
- Домен tyteda.ru настроен
- SSL сертификаты готовы

## Структура проекта

```
tyteda/
├── backend/           # Django API
├── frontend/          # React приложение
├── docker-compose.yml # Docker конфигурация
├── nginx.conf         # Nginx конфигурация
└── ssl/              # SSL сертификаты
```

## Быстрый деплой

### 1. Клонирование и настройка

```bash
git clone <repository>
cd tyteda
```

### 2. Подготовка SSL сертификатов

```bash
mkdir ssl
# Поместите сертификаты в папку ssl/
# - cert.pem
# - key.pem
```

### 3. Запуск всех сервисов

```bash
# Сборка и запуск всех контейнеров
docker-compose up -d --build

# Проверка статуса
docker-compose ps
```

### 4. Проверка работы

- Frontend: https://tyteda.ru
- Backend API: https://tyteda.ru/api/
- Admin: https://tyteda.ru/admin/

## Поэтапный деплой

### 1. База данных

```bash
docker-compose up db -d
```

### 2. Backend

```bash
docker-compose up backend -d
```

### 3. Frontend

```bash
docker-compose up frontend -d
```

### 4. Nginx

```bash
docker-compose up nginx -d
```

## Управление

### Просмотр логов

```bash
# Все сервисы
docker-compose logs

# Конкретный сервис
docker-compose logs backend
docker-compose logs frontend
docker-compose logs nginx
```

### Остановка

```bash
docker-compose down
```

### Перезапуск

```bash
docker-compose restart
```

### Обновление

```bash
docker-compose down
docker-compose up -d --build
```

## Мониторинг

### Проверка контейнеров

```bash
docker-compose ps
```

### Использование ресурсов

```bash
docker stats
```

### Проверка сетей

```bash
docker network ls
```

## Troubleshooting

### Проблемы с базой данных

```bash
# Проверка подключения
docker-compose exec backend python manage.py dbshell

# Сброс миграций
docker-compose exec backend python manage.py migrate --fake-initial
```

### Проблемы с frontend

```bash
# Проверка сборки
docker-compose exec frontend ls -la /usr/share/nginx/html
```

### Проблемы с nginx

```bash
# Проверка конфигурации
docker-compose exec nginx nginx -t

# Перезапуск nginx
docker-compose restart nginx
```

## Безопасность

- Все пароли и ключи должны быть в переменных окружения
- SSL сертификаты должны быть актуальными
- Регулярно обновляйте образы Docker

## Производительность

- Backend: 3 workers для gunicorn
- Frontend: nginx для статических файлов
- PostgreSQL: настроена для продакшена 