# 📋 Компоненты для рефакторинга

## 📍 Расположение файлов

### 1. Testimonials (Отзывы)
**Файл:** `components/Testimonials.tsx`

**Хардкод данные находятся:**
- Строки **17-50**: объект `reviewsData` с отзывами для разных платформ
- Структура: `Record<Platform, Review[]>` где Platform = 'google' | 'yelp' | 'facebook' | 'angi'
- Каждый отзыв содержит: `name`, `date`, `text`, `service`, `stars`

**Что нужно сделать:**
- Создать Content Type "Testimonial" в Strapi
- Поля: name, date, text, service, stars, platform
- Рефакторить компонент для использования `useTestimonials()` хука

---

### 2. FAQ (Часто задаваемые вопросы)
**Файл:** `components/FAQ.tsx`

**Хардкод данные находятся:**
- Строки **~60-120** (нужно проверить точные строки): массив `faqs` или `faqData`
- Каждый FAQ содержит: вопрос, ответ, иконку, цвет

**Что нужно сделать:**
- Создать Content Type "FAQ" в Strapi
- Поля: question, answer, icon, color, category (опционально)
- Рефакторить компонент для использования `useFAQ()` хука

---

### 3. TeamSection (Команда)
**Файл:** `components/TeamSection.tsx`

**Хардкод данные находятся:**
- Строки **6-39**: массив `team` с данными о команде
- Каждый член команды содержит: id, name, role, image, specialty, exp

**Что нужно сделать:**
- Создать Content Type "TeamMember" в Strapi
- Поля: name, role, image (Media), specialty, exp, order (для сортировки)
- Рефакторить компонент для использования `useTeamMembers()` хука

---

## 🔗 Прямые ссылки на код

### Testimonials.tsx
```
/Users/yurikalandarov/Projects/Clinic--1/components/Testimonials.tsx
```

**Хардкод данные:**
- Строки 17-50: `reviewsData` объект

### FAQ.tsx
```
/Users/yurikalandarov/Projects/Clinic--1/components/FAQ.tsx
```

**Хардкод данные:**
- Нужно проверить точные строки, но обычно это массив `faqs` или `faqData`

### TeamSection.tsx
```
/Users/yurikalandarov/Projects/Clinic--1/components/TeamSection.tsx
```

**Хардкод данные:**
- Строки 6-39: массив `team`

---

## 📊 Статистика хардкода

| Компонент | Количество записей | Строки кода |
|-----------|-------------------|-------------|
| Testimonials | ~24 отзыва (6 на платформу × 4 платформы) | ~34 строки |
| FAQ | ~10-15 вопросов | ~60-80 строк |
| TeamSection | 4 члена команды | ~34 строки |

---

## 🎯 Приоритет рефакторинга

1. **TeamSection** - самый простой (4 записи, простая структура)
2. **FAQ** - средняя сложность (10-15 записей, но простая структура)
3. **Testimonials** - самый сложный (много данных, табы по платформам)

---

## 📝 План действий для каждого компонента

### Для каждого компонента нужно:

1. ✅ Создать Content Type в Strapi
2. ✅ Заполнить тестовыми данными
3. ✅ Создать хук (useTestimonials, useFAQ, useTeamMembers)
4. ✅ Рефакторить компонент
5. ✅ Протестировать

---

**Готов начать рефакторинг? С какого компонента начнем? 🚀**






