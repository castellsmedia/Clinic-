# 🎯 Настройка FAQ в Strapi

## ✅ Что уже сделано в коде:

1. ✅ Создан хук `useFAQ` (`src/hooks/useFAQ.ts`)
2. ✅ Добавлен API метод `strapiFAQ.getFAQs()` в `src/api/strapi.ts`
3. ✅ Создана утилита для иконок `faqIconMapper.ts`
4. ✅ Рефакторен компонент `FAQ` для использования Strapi
5. ✅ Добавлены состояния загрузки и ошибок

---

## 📋 Что нужно сделать в Strapi:

### Шаг 1: Создать Content Type "FAQ"

1. **Открой Strapi Admin:** http://localhost:1337/admin

2. **Перейди в Content-Type Builder:**
   - В левом меню найди **Content-Type Builder**
   - Нажми **Create new collection type**

3. **Введи имя:**
   ```
   Display name: FAQ
   ```
   Нажми **Continue**

4. **Добавь поля** (после каждого поля нажимай "Add another field"):

   **Поле 1: question** (вопрос)
   - Тип: **Text** → **Short text**
   - Field name: `question`
   - ⚙️ Settings: включи **Required**
   - Нажми **Finish**

   **Поле 2: answer** (ответ)
   - Тип: **Text** → **Long text**
   - Field name: `answer`
   - ⚙️ Settings: включи **Required**
   - Нажми **Finish**

   **Поле 3: icon** (название иконки)
   - Тип: **Text** → **Short text**
   - Field name: `icon`
   - Нажми **Finish**

   **Поле 4: color** (цвет)
   - Тип: **Text** → **Short text**
   - Field name: `color`
   - Нажми **Finish**

   **Поле 5: order** (порядок сортировки)
   - Тип: **Number** → **Integer**
   - Field name: `order`
   - Нажми **Finish**

5. **Сохрани:**
   - Нажми **Save** (вверху справа)
   - Подожди пока Strapi создаст структуру

---

### Шаг 2: Настроить Permissions

1. **Открой настройки:**
   ```
   Settings (⚙️) → Users & Permissions Plugin → Roles → Public
   ```

2. **Найди FAQ в списке Permissions**

3. **Включи галочки:**
   - ✅ **find** - получить список всех FAQ
   - ✅ **findOne** - получить один FAQ

4. **Нажми Save**

---

### Шаг 3: Заполнить данными

1. **Открой Content Manager:**
   - В левом меню найди **Content Manager**
   - Выбери **FAQ**

2. **Создай первый FAQ:**
   - Нажми **Create new entry**
   - Заполни:
     ```
     question: Is it better to repair or replace my appliance?
     answer: Our rule of thumb: if repair costs are less than 50% of a new machine's price, repair is better. Our techs give honest advice on whether your specific model is worth saving.
     icon: Wallet
     color: #00B67A
     order: 1
     ```
   - Нажми **Save** → **Publish**

3. **Создай остальные FAQ:**

   **FAQ 2:**
   ```
   question: Do you warranty your parts and labor?
   answer: Yes! We provide a 90-day warranty on all labor and parts. If the appliance fails for the same reason within 90 days, we fix it for free.
   icon: ShieldCheck
   color: #1866B9
   order: 2
   ```

   **FAQ 3:**
   ```
   question: How quickly can you fix my refrigerator?
   answer: We prioritize refrigeration calls because we know food spoils fast. Same-Day Service is available for most calls booked before noon.
   icon: Clock
   color: #E30613
   order: 3
   ```

   **FAQ 4:**
   ```
   question: Do you service high-end brands like Sub-Zero?
   answer: Absolutely. We specialize in luxury brands including Sub-Zero, Viking, Wolf, Thermador, Miele, and Bosch, as well as standard brands like Samsung and LG.
   icon: BadgeCheck
   color: #FDC506
   order: 4
   ```

---

### Доступные иконки для поля `icon`:

Можно использовать следующие названия:
- `Wallet` или `wallet`
- `ShieldCheck` или `shield-check` или `shield`
- `Clock` или `clock`
- `BadgeCheck` или `badge-check` или `badge`

Если иконка не указана или неизвестна - будет использоваться `BadgeCheck` по умолчанию.

---

### Цвета (hex формат):

- `#00B67A` - зеленый
- `#1866B9` - синий
- `#E30613` - красный
- `#FDC506` - желтый

Если цвет не указан - будет автоматически выбран из списка по умолчанию.

---

### Шаг 4: Проверить работу

1. **Проверь API:**
   - Открой в браузере: `http://localhost:1337/api/faqs?populate=*`
   - Должны вернуться созданные FAQ в формате JSON

2. **Проверь на сайте:**
   - Обнови страницу: http://localhost:3000
   - Прокрути до секции "GOT QUESTIONS?"
   - Должны отобразиться FAQ из Strapi

---

## ✅ Чек-лист:

- [ ] Content Type "FAQ" создан с 5 полями (question, answer, icon, color, order)
- [ ] Permissions настроены (Public → FAQ → find, findOne)
- [ ] Создано минимум 4 FAQ вопроса
- [ ] Все записи опубликованы (Save → Publish)
- [ ] API возвращает данные: `http://localhost:1337/api/faqs`
- [ ] Компонент отображает FAQ на сайте

---

**Когда всё готово - FAQ будет работать со Strapi! 🚀**




