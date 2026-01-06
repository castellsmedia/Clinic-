#!/bin/bash

# Скрипт для деплоя Backend (Strapi)
# Использование: ./deploy-backend.sh

set -e

echo "🚀 Начинаем деплой Backend..."

# Переходим в директорию backend
cd "$(dirname "$0")/backend"

# Проверяем наличие .env файла
if [ ! -f .env ]; then
    echo "❌ Ошибка: файл .env не найден!"
    echo "Создайте файл .env на основе примера"
    exit 1
fi

# Устанавливаем зависимости
echo "📦 Устанавливаем зависимости..."
npm install

# Собираем проект
echo "🔨 Собираем проект для production..."
npm run build

# Перезапускаем через PM2 (если установлен)
if command -v pm2 &> /dev/null; then
    echo "🔄 Перезапускаем через PM2..."
    pm2 restart strapi-backend || pm2 start npm --name "strapi-backend" -- start
    echo "✅ Backend перезапущен через PM2"
else
    echo "⚠️  PM2 не установлен. Запустите вручную: npm start"
fi

echo "✅ Деплой Backend завершен!"

