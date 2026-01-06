# ⚡ Быстрая схема: Как это работает

## 📦 Это ДВА ОТДЕЛЬНЫХ ПРОЕКТА

```
┌─────────────────────────────────────────┐
│         Clinic--1/                      │
│  (Твой текущий проект)                  │
└─────────────────────────────────────────┘
            │
            ├─────────────────┬─────────────────┐
            │                 │                 │
            ▼                 ▼                 ▼
    ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
    │  Frontend   │   │  Backend    │   │   .git/     │
    │  (React)    │   │  (Strapi)   │   │             │
    │             │   │             │   │             │
    │ package.json│   │ package.json│   │             │
    │ npm run dev │   │ npm run     │   │             │
    │ Port: 3000  │   │  develop    │   │             │
    │             │   │ Port: 1337  │   │             │
    └──────┬──────┘   └──────┬──────┘   └─────────────┘
           │                 │
           │   HTTP API      │
           │   Requests      │
           │  (JSON Data)    │
           └─────────────────┘
```

## 🚀 Как запустить

### Команды (2 терминала):

```bash
# Терминал 1 - Backend (Strapi)
cd backend
npm run develop
# → Открыть http://localhost:1337/admin

# Терминал 2 - Frontend (React)
# (в корне проекта)
npm run dev
# → Открыть http://localhost:3000
```

## 🔄 Поток данных

```
1. Пользователь открывает сайт
   http://localhost:3000
        │
        ▼
2. React компонент делает запрос:
   fetch('http://localhost:1337/api/services')
        │
        ▼
3. Strapi получает запрос, читает из БД
        │
        ▼
4. Strapi возвращает JSON:
   { data: [{ title: "Service 1", ... }] }
        │
        ▼
5. React получает данные и рендерит UI
```

## 📁 Структура папок (после настройки)

```
Clinic--1/
│
├── backend/              ← Strapi CMS (НОВЫЙ проект)
│   ├── src/
│   │   └── api/
│   ├── config/
│   ├── package.json
│   └── .env
│
├── src/                  ← React Frontend (ТВОЙ текущий проект)
│   ├── components/
│   ├── api/
│   │   └── strapi.ts     ← API клиент для Strapi
│   └── App.tsx
│
├── package.json
└── .env.local            ← Настройки для React
```

## ⚙️ Конфигурация

### Frontend (.env.local):
```env
VITE_STRAPI_URL=http://localhost:1337
VITE_STRAPI_API_TOKEN=твой_токен
```

### Backend (backend/.env):
```env
DATABASE_CLIENT=sqlite
PORT=1337
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

## ✅ Главное понять

1. **Два отдельных проекта** с разными `package.json`
2. **Два разных порта**: Frontend (3000), Backend (1337)
3. **Связь через HTTP API**: React → HTTP → Strapi → Database
4. **Запускать оба одновременно** во время разработки

## 🎯 Админка Strapi

- **URL**: http://localhost:1337/admin
- **Назначение**: Управление контентом (добавление/редактирование)
- **Доступ**: Только для админов (создается при первом запуске)

## 🌐 Публичный сайт (React)

- **URL**: http://localhost:3000
- **Назначение**: Показ контента пользователям
- **Доступ**: Для всех (публичный сайт)






