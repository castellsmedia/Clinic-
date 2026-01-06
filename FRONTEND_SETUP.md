# 🎨 Настройка Frontend для работы со Strapi

## ✅ Что уже сделано:

1. ✅ Установлены зависимости: `axios`, `@tanstack/react-query`
2. ✅ Создан API клиент: `src/api/strapi.ts`
3. ✅ Настроен React Query Provider в `index.tsx`
4. ✅ Создан тестовый компонент: `src/components/StrapiTest.tsx`
5. ✅ Добавлены TypeScript типы для переменных окружения

---

## 🔧 Что нужно сделать сейчас:

### Шаг 1: Создать файл `.env.local`

В корне проекта создай файл `.env.local` со следующим содержимым:

```env
# Strapi Configuration
VITE_STRAPI_URL=http://localhost:1337

# API Token - ВСТАВЬ СЮДА ТВОЙ ТОКЕН ИЗ STRAPI!
VITE_STRAPI_API_TOKEN=твой_токен_здесь
```

**Как получить токен:**
1. Открой Strapi админ-панель: http://localhost:1337/admin
2. Settings (⚙️) → API Tokens
3. Скопируй токен который ты создавал ранее
4. Вставь его в `.env.local` после `VITE_STRAPI_API_TOKEN=`

**⚠️ ВАЖНО:**
- Файл `.env.local` уже должен быть в `.gitignore` (не коммить токены!)
- После изменения `.env.local` нужно перезапустить dev server

---

### Шаг 2: Перезапустить React приложение

```bash
# Останови текущий процесс (Ctrl+C)
# Затем запусти заново:
npm run dev
```

**Почему нужно перезапустить:**
- Vite загружает переменные окружения только при старте
- После изменения `.env.local` нужно перезапустить

---

### Шаг 3: Проверить работу

1. Открой браузер: http://localhost:3000
2. Вверху страницы должен появиться тестовый компонент "Strapi Connection Test"
3. Должны отобразиться услуги из Strapi

**Что должно быть видно:**
- ✅ Зеленая рамка с сообщением "Успешно!"
- ✅ Количество услуг из Strapi
- ✅ Список услуг с названиями и описаниями

**Если видишь ошибку:**
- Проверь что Strapi запущен (`npm run develop` в папке backend)
- Проверь что токен правильный в `.env.local`
- Проверь что Permissions настроены в Strapi
- Открой консоль браузера (F12) и посмотри ошибки

---

## 📁 Структура созданных файлов:

```
src/
├── api/
│   └── strapi.ts              ← API клиент для Strapi
├── components/
│   └── StrapiTest.tsx         ← Тестовый компонент
└── vite-env.d.ts              ← TypeScript типы для env переменных

.env.local                      ← Переменные окружения (создай вручную)
```

---

## 🔍 Как работает:

### 1. API Клиент (`src/api/strapi.ts`)

```typescript
// Создает настроенный axios клиент
export const strapiApi = axios.create({
  baseURL: 'http://localhost:1337/api',
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`
  }
});

// Предоставляет функции для получения данных
export const strapiServices = {
  async getServices() { ... }
};
```

### 2. React Query (`index.tsx`)

```typescript
// Оборачивает приложение в QueryClientProvider
// Это позволяет использовать useQuery в любом компоненте
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### 3. Тестовый компонент (`StrapiTest.tsx`)

```typescript
// Использует useQuery для получения данных
const { data, isLoading, error } = useQuery({
  queryKey: ['services'],
  queryFn: () => strapiServices.getServices(),
});
```

---

## ✅ Чек-лист:

- [ ] Файл `.env.local` создан
- [ ] API Token добавлен в `.env.local`
- [ ] React приложение перезапущено
- [ ] Тестовый компонент показывает данные из Strapi
- [ ] Нет ошибок в консоли браузера

---

## 🎯 Следующие шаги:

После того как тестовый компонент работает:

1. **Удали тестовый компонент** из `App.tsx` (строки с `<StrapiTest />`)
2. **Начни рефакторить реальные компоненты** для использования Strapi API
3. **Начни с простых компонентов**: Testimonials, Brands

---

**Когда всё работает - напиши мне и я помогу с рефакторингом компонентов! 🚀**






