# 🎯 План на сегодня (1-2 часа)

## ⏱️ Временные рамки

**Доступное время:** 1-2 часа
**Цель:** Рефакторить 1-2 компонента для работы со Strapi

---

## 📋 План действий

### ✅ Уже сделано:
- [x] Strapi установлен и настроен
- [x] Frontend подключен к Strapi
- [x] ServicesSection рефакторен и работает
- [x] Проекты запущены

---

### 🎯 Задачи на сегодня (1-2 часа)

#### Задача 1: Рефакторить TeamSection (30-40 минут)

**Шаг 1.1: Создать Content Type в Strapi (10 мин)**
- Открыть Strapi Admin: http://localhost:1337/admin
- Content-Type Builder → Create new collection type
- Название: `TeamMember`
- Поля:
  - `name` (Text, Short text, Required)
  - `role` (Text, Short text)
  - `image` (Media, Single media)
  - `specialty` (Text, Short text)
  - `exp` (Text, Short text) - опыт работы
  - `order` (Number, Integer) - для сортировки

**Шаг 1.2: Настроить Permissions (2 мин)**
- Settings → Users & Permissions → Roles → Public
- TeamMember → включить `find` и `findOne`
- Save

**Шаг 1.3: Заполнить данными (5 мин)**
- Content Manager → TeamMember → Create new entry
- Добавить 4 членов команды (скопировать из компонента)
- Save → Publish

**Шаг 1.4: Создать хук useTeamMembers (10 мин)**
- Создать `src/hooks/useTeamMembers.ts`
- Использовать React Query
- Преобразовать данные из Strapi формата

**Шаг 1.5: Рефакторить компонент (10 мин)**
- Заменить хардкод массив на `useTeamMembers()`
- Добавить состояния loading/error
- Протестировать

---

#### Задача 2: Рефакторить FAQ (30-40 минут)

**Шаг 2.1: Создать Content Type в Strapi (10 мин)**
- Content-Type Builder → Create new collection type
- Название: `FAQ`
- Поля:
  - `question` (Text, Short text, Required)
  - `answer` (Text, Long text, Required)
  - `icon` (Text, Short text) - название иконки
  - `color` (Text, Short text) - hex цвет
  - `order` (Number, Integer) - для сортировки

**Шаг 2.2: Настроить Permissions (2 мин)**
- Public → FAQ → включить `find` и `findOne`

**Шаг 2.3: Заполнить данными (5 мин)**
- Добавить 4 FAQ из компонента
- Save → Publish

**Шаг 2.4: Создать хук useFAQ (10 мин)**
- Создать `src/hooks/useFAQ.ts`
- Добавить маппинг иконок

**Шаг 2.5: Рефакторить компонент (10 мин)**
- Заменить хардкод массив на `useFAQ()`
- Добавить состояния loading/error
- Протестировать

---

## ⏰ Распределение времени

| Задача | Время | Приоритет |
|--------|-------|-----------|
| TeamSection (полностью) | 30-40 мин | Высокий |
| FAQ (полностью) | 30-40 мин | Высокий |
| Тестирование | 10-20 мин | Средний |
| **ИТОГО** | **70-100 мин** | |

---

## 🎯 Результат к концу сессии

После выполнения плана:
- ✅ TeamSection работает со Strapi
- ✅ FAQ работает со Strapi
- ✅ 2 компонента полностью рефакторены
- ✅ Данные управляются через Strapi админку

---

## 🚀 Быстрый старт

**Начнем с TeamSection - он проще!**

1. Открой Strapi: http://localhost:1337/admin
2. Создай Content Type "TeamMember"
3. Скажи "готово" и я продолжу с кодом

---

## 📝 Чек-лист прогресса

### TeamSection:
- [ ] Content Type создан
- [ ] Permissions настроены
- [ ] Данные заполнены
- [ ] Хук создан
- [ ] Компонент рефакторен
- [ ] Протестировано

### FAQ:
- [ ] Content Type создан
- [ ] Permissions настроены
- [ ] Данные заполнены
- [ ] Хук создан
- [ ] Компонент рефакторен
- [ ] Протестировано

---

**Готов начать? Начни с создания Content Type TeamMember в Strapi! 🚀**





