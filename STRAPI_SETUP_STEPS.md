# 📝 Пошаговая инструкция: Настройка Strapi

## ✅ Шаг 1: API Token

1. Settings (⚙️) → API Tokens → Create new API Token
2. Заполни:
   - Name: `Frontend API Token`
   - Token type: `Read-only`
   - Duration: `Unlimited`
3. **Скопируй токен!** (показывается только один раз)
4. Сохрани токен - он понадобится для `.env.local`

---

## 📋 Шаг 2: Создать Content Type "Service"

### Что такое Content Type?
Это структура данных - как таблица в базе данных. Определяет какие поля будет иметь каждая услуга.

### Как создать:

1. **Открой Content-Type Builder:**
   - В левом меню найди **Content-Type Builder**
   - Нажми **Create new collection type**

2. **Введи имя:**
   ```
   Display name: Service
   ```
   Нажми **Continue**

3. **Добавь поля** (после каждого поля нажимай "Add another field"):

   **Поле 1: title** (название услуги)
   - Тип: **Text** → выбери **Short text**
   - Field name: `title` (автоматически)
   - ⚙️ Settings: включи **Required** (обязательное поле)
   - Нажми **Finish**

   **Поле 2: description** (описание)
   - Тип: **Text** → выбери **Long text**
   - Field name: `description`
   - Нажми **Finish**

   **Поле 3: icon** (название иконки)
   - Тип: **Text** → выбери **Short text**
   - Field name: `icon`
   - Нажми **Finish**

   **Поле 4: category** (категория)
   - Тип: **Enumeration**
   - Field name: `category`
   - В поле **Values** введи (каждое на новой строке):
     ```
     kitchen
     laundry
     ```
   - Нажми **Finish**

   **Поле 5: slug** (URL-friendly название)
   - Тип: **Text** → выбери **Short text**
   - Field name: `slug`
   - ⚙️ Settings: включи **Required** и **Unique**
   - Нажми **Finish**

   **Поле 6: image** (изображение, опционально)
   - Тип: **Media** → выбери **Single media**
   - Field name: `image`
   - Нажми **Finish**

4. **Сохрани:**
   - Нажми **Save** (вверху справа)
   - Подожди пока Strapi создаст структуру

---

## 🔐 Шаг 3: Настроить Permissions (права доступа)

### Зачем?
Чтобы React приложение могло читать данные без авторизации.

### Как:

1. **Открой настройки:**
   ```
   Settings (⚙️) → Users & Permissions Plugin → Roles → Public
   ```

2. **Найди Service в списке Permissions**

3. **Включи галочки:**
   - ✅ **find** - получить список всех услуг
   - ✅ **findOne** - получить одну услугу по ID

4. **Нажми Save** (вверху справа)

5. **Проверь:**
   - Открой в браузере: `http://localhost:1337/api/services`
   - Должен вернуться JSON: `{"data":[],"meta":{}}`
   - Если ошибка 403 - проверь что Permissions сохранены

---

## 📝 Шаг 4: Создать тестовые данные

### Как:

1. **Открой Content Manager:**
   - В левом меню найди **Content Manager**
   - Выбери **Service** (если не видишь - обнови страницу)

2. **Создай первую услугу:**
   - Нажми **Create new entry**
   - Заполни:
     ```
     title: Refrigeration
     description: Surgical repair for Sub-Zero, Fridges, Freezers, and Ice Makers. Sealed system experts.
     icon: Refrigerator
     category: kitchen
     slug: refrigeration
     image: (можно оставить пустым)
     ```
   - Нажми **Save** (вверху справа)
   - Нажми **Publish** (чтобы сделать публичным)

3. **Создай еще услуги:**
   - **Cooking:**
     - title: `Cooking`
     - description: `Ovens, Ranges, Stoves & Cooktops. Gas and Electric ignition experts.`
     - icon: `Flame`
     - category: `kitchen`
     - slug: `cooking`

   - **Laundry Room:**
     - title: `Laundry Room`
     - description: `Washing Machines & Dryers. Fixing leaks, spins, drums, and heating elements.`
     - icon: `WashingMachine`
     - category: `laundry`
     - slug: `laundry-room`

4. **Проверь API:**
   - Открой: `http://localhost:1337/api/services`
   - Должны вернуться созданные услуги в формате JSON

---

## ✅ Чек-лист

После выполнения всех шагов проверь:

- [ ] API Token создан и скопирован
- [ ] Content Type "Service" создан с 6 полями
- [ ] Permissions настроены (Public → Service → find, findOne)
- [ ] Создано минимум 2-3 тестовые услуги
- [ ] API возвращает данные: `http://localhost:1337/api/services`

---

**Когда всё готово - напиши мне и я настрою Frontend! 🚀**






