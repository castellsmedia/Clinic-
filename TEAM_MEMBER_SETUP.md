# 🎯 Настройка TeamMember в Strapi

## ✅ Что уже сделано в коде:

1. ✅ Создан хук `useTeamMembers` (`src/hooks/useTeamMembers.ts`)
2. ✅ Добавлен API метод `strapiTeam.getTeamMembers()` в `src/api/strapi.ts`
3. ✅ Рефакторен компонент `TeamSection` для использования Strapi
4. ✅ Добавлены состояния загрузки и ошибок

---

## 📋 Что нужно сделать в Strapi:

### Шаг 1: Создать Content Type "TeamMember"

1. **Открой Strapi Admin:** http://localhost:1337/admin

2. **Перейди в Content-Type Builder:**
   - В левом меню найди **Content-Type Builder**
   - Нажми **Create new collection type**

3. **Введи имя:**
   ```
   Display name: TeamMember
   ```
   Нажми **Continue**

4. **Добавь поля** (после каждого поля нажимай "Add another field"):

   **Поле 1: name** (имя)
   - Тип: **Text** → **Short text**
   - Field name: `name`
   - ⚙️ Settings: включи **Required**
   - Нажми **Finish**

   **Поле 2: role** (должность)
   - Тип: **Text** → **Short text**
   - Field name: `role`
   - Нажми **Finish**

   **Поле 3: image** (фото)
   - Тип: **Media** → **Single media**
   - Field name: `image`
   - Нажми **Finish**

   **Поле 4: specialty** (специализация)
   - Тип: **Text** → **Short text**
   - Field name: `specialty`
   - Нажми **Finish**

   **Поле 5: exp** (опыт работы)
   - Тип: **Text** → **Short text**
   - Field name: `exp`
   - Нажми **Finish**

   **Поле 6: memberId** (ID члена команды, например UNIT-01)
   - Тип: **Text** → **Short text**
   - Field name: `memberId` (⚠️ НЕ используй `id` - это зарезервированное имя!)
   - Нажми **Finish**

   **Поле 7: order** (порядок сортировки)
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

2. **Найди TeamMember в списке Permissions**

3. **Включи галочки:**
   - ✅ **find** - получить список всех членов команды
   - ✅ **findOne** - получить одного члена команды

4. **Нажми Save**

---

### Шаг 3: Заполнить данными

1. **Открой Content Manager:**
   - В левом меню найди **Content Manager**
   - Выбери **TeamMember**

2. **Создай первого члена команды:**
   - Нажми **Create new entry**
   - Заполни:
     ```
     name: Alex Richardson
     role: Founder & Chief Tech
     image: (загрузи изображение или оставь пустым)
     specialty: High-End Refrigeration
     exp: 23 Years
     memberId: UNIT-01
     order: 1
     ```
   - Нажми **Save** → **Publish**

3. **Создай остальных членов команды:**

   **Член 2:**
   ```
   name: Sarah Jenkins
   role: Head of Dispatch
   specialty: Logistics & Support
   exp: 12 Years
   memberId: HQ-LEAD
   order: 2
   ```

   **Член 3:**
   ```
   name: Mike Thompson
   role: Senior Technician
   specialty: Gas & Electric Ranges
   exp: 18 Years
   memberId: UNIT-04
   order: 3
   ```

   **Член 4:**
   ```
   name: David Lee
   role: Field Specialist
   specialty: Laundry Systems
   exp: 9 Years
   memberId: UNIT-09
   order: 4
   ```

4. **Для изображений:**
   - Можно загрузить свои фото через Media Library
   - Или оставить пустым (будет показан placeholder)
   - Или использовать URL из Unsplash (как в оригинале)

---

### Шаг 4: Проверить работу

1. **Проверь API:**
   - Открой в браузере: `http://localhost:1337/api/team-members?populate=*`
   - Должны вернуться созданные члены команды в формате JSON

2. **Проверь на сайте:**
   - Обнови страницу: http://localhost:3000
   - Прокрути до секции "THE SPECIALISTS"
   - Должны отобразиться члены команды из Strapi

---

## ✅ Чек-лист:

- [ ] Content Type "TeamMember" создан с 7 полями (name, role, image, specialty, exp, memberId, order)
- [ ] Permissions настроены (Public → TeamMember → find, findOne)
- [ ] Создано минимум 4 члена команды
- [ ] Все записи опубликованы (Save → Publish)
- [ ] API возвращает данные: `http://localhost:1337/api/team-members`
- [ ] Компонент отображает данные на сайте

---

## 🎨 Дополнительно: Загрузка изображений

Если хочешь загрузить свои фото:

1. В Strapi: **Media Library** → **Upload files**
2. Загрузи изображения
3. В Content Manager → TeamMember → выбери запись
4. В поле **image** нажми и выбери загруженное изображение
5. Save → Publish

**Формат изображений:**
- Рекомендуемый размер: 800x800px или больше
- Формат: JPG, PNG
- Квадратные изображения лучше всего подходят для карточек

---

**Когда всё готово - напиши и я помогу с FAQ! 🚀**

