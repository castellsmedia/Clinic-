# Appliance Repair Clinic | Cool Doc

Лендинг-пейдж для ремонтной службы бытовой техники в Лос-Анджелесе.

## 📚 Документация проекта

### 🚀 Быстрый старт
- **[QUICK_START.md](./QUICK_START.md)** - Краткая схема как работает проект (Strapi + React)

### 🏗️ Архитектура
- **[ACTION_PLAN.md](./ACTION_PLAN.md)** - План действий и текущий статус

### ⚙️ Настройка
- **[STRAPI_SETUP_STEPS.md](./STRAPI_SETUP_STEPS.md)** - Пошаговая инструкция по настройке Strapi

---

## 🎯 Текущее состояние

**Архитектура:** Монолитный React проект с хардкод данными
**Цель:** Рефакторинг в Headless CMS архитектуру (Strapi + React)

**Статус:**
- ✅ Strapi установлен в `backend/`
- ✅ CORS настроен
- ✅ Пользователь зарегистрирован
- 🔄 Настройка Content Types в процессе

---

## 🚀 Локальный запуск

### Backend (Strapi):
```bash
cd backend
npm run develop
# → http://localhost:1337/admin
```

### Frontend (React):
```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## 📦 Структура проекта

```
Clinic--1/
├── src/                    # React компоненты (текущий код)
├── components/             # UI компоненты
├── services/               # Сервисы (Gemini API)
├── backend/                # Strapi CMS
└── docs/                   # Документация
```

---

## 🔄 План рефакторинга

1. ✅ Настройка Strapi Backend
2. ⬜ Настройка Frontend API клиента
3. ⬜ Рефакторинг Frontend компонентов
4. ⬜ Интеграция Stripe
5. ⬜ Создание админ-панели
6. ⬜ Деплой

---

## 📖 Полезные ссылки

- [Strapi Documentation](https://docs.strapi.io/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
