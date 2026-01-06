# 🔧 Решение проблем подключения к Strapi

## ✅ Что уже сделано:

1. ✅ API Token добавлен в `.env.local`
2. ✅ Strapi запускается в фоновом режиме

---

## 📋 Чек-лист для проверки:

### 1. Проверь что Strapi запущен

Открой в браузере: **http://localhost:1337/admin**

Если страница открывается - Strapi работает ✅
Если не открывается - Strapi не запущен ❌

**Как запустить вручную:**
```bash
cd backend
npm run develop
```

Подожди 30-60 секунд пока Strapi запустится.

---

### 2. Проверь что API работает

Открой в браузере: **http://localhost:1337/api/services**

**Должен вернуться JSON:**
```json
{
  "data": [...],
  "meta": {...}
}
```

Если видишь JSON - API работает ✅
Если ошибка 403 - проверь Permissions (см. ниже)
Если ошибка 404 - проверь что Content Type создан

---

### 3. Проверь Permissions в Strapi

1. Открой Strapi админку: http://localhost:1337/admin
2. Settings (⚙️) → Users & Permissions Plugin → Roles → Public
3. Найди **Service** в списке
4. Убедись что включены:
   - ✅ **find**
   - ✅ **findOne**
5. Нажми **Save**

---

### 4. Перезапусти React приложение

**ВАЖНО:** После изменения `.env.local` нужно перезапустить!

```bash
# Останови текущий процесс (Ctrl+C)
# Затем запусти заново:
npm run dev
```

---

### 5. Проверь консоль браузера

Открой DevTools (F12) → Console

**Если видишь ошибки:**
- `Network Error` - Strapi не запущен или неправильный URL
- `401 Unauthorized` - неправильный токен
- `403 Forbidden` - Permissions не настроены
- `CORS error` - CORS не настроен в Strapi

---

## 🐛 Частые проблемы:

### Проблема: Network Error

**Причины:**
- Strapi не запущен
- Неправильный URL в `.env.local`
- Порт 1337 занят другим приложением

**Решение:**
1. Проверь что Strapi запущен: `lsof -i :1337`
2. Проверь `.env.local`: `VITE_STRAPI_URL=http://localhost:1337`
3. Перезапусти React приложение

---

### Проблема: 401 Unauthorized

**Причина:** Неправильный или отсутствующий API Token

**Решение:**
1. Проверь что токен в `.env.local`: `VITE_STRAPI_API_TOKEN=твой_токен`
2. Убедись что токен скопирован полностью (без пробелов)
3. Перезапусти React приложение

---

### Проблема: 403 Forbidden

**Причина:** Permissions не настроены для Public роли

**Решение:**
1. Strapi Admin → Settings → Users & Permissions → Roles → Public
2. Service → включи **find** и **findOne**
3. Нажми **Save**

---

### Проблема: CORS Error

**Причина:** CORS не настроен в Strapi

**Решение:**
1. Проверь файл `backend/config/server.ts`
2. Убедись что есть:
```typescript
cors: {
  enabled: true,
  origin: ['http://localhost:3000', 'http://localhost:5173'],
}
```
3. Перезапусти Strapi

---

## ✅ Когда всё работает:

Тестовый компонент должен показать:
- ✅ Зеленую рамку "Strapi Connection Test - Успешно!"
- ✅ Количество услуг из Strapi
- ✅ Список услуг с данными

---

**Если проблема не решена - напиши какая именно ошибка в консоли браузера!**






