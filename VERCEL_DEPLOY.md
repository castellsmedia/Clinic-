# 🚀 Деплой на Vercel

## ✅ Что можно задеплоить

**Frontend (React + Vite)** - ✅ **ДА, отлично работает на Vercel**

**Backend (Strapi)** - ❌ **НЕТ, Vercel не подходит для Strapi**

---

## 📋 План деплоя

### 1. Frontend на Vercel

#### Шаг 1: Подготовка проекта

Убедитесь, что у вас есть:
- ✅ `package.json` с командой `build`
- ✅ `vercel.json` (уже создан)
- ✅ Переменные окружения настроены

#### Шаг 2: Деплой через Vercel CLI

```bash
# Установите Vercel CLI (если еще не установлен)
npm i -g vercel

# Войдите в аккаунт
vercel login

# Деплой (из корня проекта)
vercel

# Для production деплоя
vercel --prod
```

#### Шаг 3: Деплой через GitHub (рекомендуется)

1. **Закоммитьте изменения:**
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push
   ```

2. **Подключите репозиторий к Vercel:**
   - Зайдите на [vercel.com](https://vercel.com)
   - Нажмите "Add New Project"
   - Импортируйте ваш GitHub репозиторий
   - Vercel автоматически определит настройки из `vercel.json`

3. **Настройте переменные окружения в Vercel:**
   - В настройках проекта → Environment Variables
   - Добавьте:
     ```
     VITE_STRAPI_URL=https://your-strapi-backend.com
     VITE_STRAPI_API_TOKEN=your-api-token
     VITE_GEMINI_API_KEY=your-gemini-key (если используется)
     ```

---

### 2. Backend (Strapi) - отдельный деплой

Vercel **не подходит** для Strapi, потому что:
- ❌ Нужна постоянная база данных (SQLite не подходит для production)
- ❌ Нужно файловое хранилище для загруженных изображений
- ❌ Нужны serverless функции с долгим временем выполнения

#### Рекомендуемые платформы для Strapi:

##### 🎯 **Вариант 1: Railway** (рекомендуется)
- ✅ Простой деплой
- ✅ Автоматическая настройка PostgreSQL
- ✅ Файловое хранилище
- ✅ Бесплатный тариф для начала

**Инструкция:**
1. Зайдите на [railway.app](https://railway.app)
2. Создайте новый проект
3. Подключите GitHub репозиторий (папка `backend/`)
4. Railway автоматически определит Strapi и настроит базу данных
5. Добавьте переменные окружения:
   ```
   DATABASE_CLIENT=postgres
   DATABASE_HOST=...
   DATABASE_PORT=...
   DATABASE_NAME=...
   DATABASE_USERNAME=...
   DATABASE_PASSWORD=...
   ```

##### 🎯 **Вариант 2: Render**
- ✅ Бесплатный тариф
- ✅ Автоматический деплой из GitHub
- ⚠️ Нужно вручную настроить базу данных

##### 🎯 **Вариант 3: Strapi Cloud**
- ✅ Официальное решение от Strapi
- ✅ Полностью управляемый сервис
- ⚠️ Платный (но есть trial)

##### 🎯 **Вариант 4: DigitalOcean / AWS / Google Cloud**
- ✅ Полный контроль
- ⚠️ Требует больше настройки

---

## 🔧 Настройка переменных окружения

### Frontend (Vercel)

В настройках проекта Vercel добавьте:

```env
VITE_STRAPI_URL=https://your-strapi-backend.railway.app
VITE_STRAPI_API_TOKEN=your-strapi-api-token
VITE_GEMINI_API_KEY=your-gemini-api-key (опционально)
```

### Backend (Strapi)

В настройках вашего Strapi хостинга:

```env
# База данных (для Railway/Render)
DATABASE_CLIENT=postgres
DATABASE_HOST=...
DATABASE_PORT=5432
DATABASE_NAME=...
DATABASE_USERNAME=...
DATABASE_PASSWORD=...
DATABASE_SSL=true

# Strapi настройки
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
JWT_SECRET=...

# CORS (важно!)
CORS_ORIGIN=https://your-frontend.vercel.app
```

---

## 📝 Чеклист перед деплоем

### Frontend:
- [ ] `vercel.json` создан
- [ ] `package.json` содержит команду `build`
- [ ] Переменные окружения подготовлены
- [ ] Проект собирается локально (`npm run build`)

### Backend:
- [ ] Strapi настроен для production
- [ ] База данных настроена (не SQLite)
- [ ] CORS настроен для домена frontend
- [ ] API Token создан в Strapi
- [ ] Все Content Types опубликованы

---

## 🧪 Тестирование после деплоя

1. **Проверьте frontend:**
   - Откройте ваш Vercel URL
   - Проверьте, что страница загружается
   - Откройте DevTools → Network
   - Проверьте, что запросы к Strapi работают

2. **Проверьте backend:**
   - Откройте `https://your-strapi-backend.com/api/heroes?populate=*`
   - Должны вернуться данные (или 404, если нет данных)

3. **Проверьте CORS:**
   - Если видите ошибки CORS в консоли браузера
   - Добавьте ваш Vercel домен в `CORS_ORIGIN` в Strapi

---

## 🐛 Решение проблем

### Проблема: "Failed to fetch" при запросах к Strapi

**Решение:**
1. Проверьте `VITE_STRAPI_URL` в Vercel (должен быть HTTPS)
2. Проверьте CORS настройки в Strapi
3. Убедитесь, что Strapi доступен публично

### Проблема: Изображения не загружаются

**Решение:**
1. Проверьте, что Strapi использует правильное хранилище (не локальное)
2. Для production используйте Cloudinary или AWS S3
3. Проверьте URL изображений в ответе API

### Проблема: 404 на всех страницах (SPA routing)

**Решение:**
- Убедитесь, что `vercel.json` содержит `rewrites` (уже добавлено)

---

## 📚 Полезные ссылки

- [Vercel Documentation](https://vercel.com/docs)
- [Strapi Deployment Guide](https://docs.strapi.io/dev-docs/deployment)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)

---

## ✅ Готово!

После выполнения всех шагов у вас будет:
- 🌐 Frontend на Vercel: `https://your-project.vercel.app`
- 🗄️ Backend на Railway/Render: `https://your-strapi.railway.app`
- 🔗 Они будут работать вместе через API

