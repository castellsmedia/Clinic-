# 🔧 Кастомная логика в Strapi

## 📋 Способы добавления логики в Strapi

### 1. Lifecycle Hooks (Самый популярный способ)

**Что это:** Функции, которые выполняются в определенные моменты жизненного цикла записи (создание, обновление, удаление).

**Где находятся:** `backend/src/api/[content-type]/content-types/[content-type]/lifecycles.ts`

**Пример: Обработка изображения при создании TeamMember**

```typescript
// backend/src/api/team-member/content-types/team-member/lifecycles.ts

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    // Пример: автоматическое вычисление
    if (data.exp) {
      // Извлекаем число из строки "23 Years"
      const years = parseInt(data.exp);
      // Можно добавить вычисленное поле
      data.experienceYears = years;
    }
  },

  async afterCreate(event) {
    const { result } = event;

    // После создания можно:
    // - Отправить email уведомление
    // - Обновить связанные данные
    // - Обработать изображение
    console.log('Team member created:', result.id);
  },

  async beforeUpdate(event) {
    const { data } = event.params;

    // Логика перед обновлением
    if (data.image) {
      // Можно обработать изображение здесь
    }
  },
};
```

---

### 2. Custom Controllers (Кастомные контроллеры)

**Что это:** Собственные API endpoints с кастомной логикой.

**Где находятся:** `backend/src/api/[content-type]/controllers/[content-type].ts`

**Пример: Кастомный endpoint для обработки изображений**

```typescript
// backend/src/api/team-member/controllers/team-member.ts

export default {
  // Переопределяем стандартный метод
  async create(ctx) {
    const { data } = ctx.request.body;

    // Кастомная логика перед созданием
    if (data.image) {
      // Обработать изображение
      const processedImage = await processImage(data.image);
      data.image = processedImage;
    }

    // Вызываем стандартный метод
    return await super.create(ctx);
  },

  // Создаем новый кастомный endpoint
  async resizeImage(ctx) {
    const { id } = ctx.params;
    const { width, height } = ctx.request.body;

    // Получаем запись
    const member = await strapi.entityService.findOne(
      'api::team-member.team-member',
      id,
      { populate: ['image'] }
    );

    if (!member.image) {
      return ctx.badRequest('No image found');
    }

    // Обрабатываем изображение
    const resizedImage = await resizeImageFile(
      member.image.url,
      width,
      height
    );

    return ctx.send({ resizedImage });
  },
};
```

---

### 3. Custom Services (Кастомные сервисы)

**Что это:** Бизнес-логика, которую можно переиспользовать.

**Где находятся:** `backend/src/api/[content-type]/services/[content-type].ts`

**Пример: Сервис для обработки изображений**

```typescript
// backend/src/api/team-member/services/team-member.ts

import sharp from 'sharp'; // библиотека для обработки изображений

export default ({ strapi }) => ({
  async processImage(imageUrl, options = {}) {
    const { width = 800, height = 800, quality = 80 } = options;

    // Загружаем изображение
    const imageBuffer = await fetchImage(imageUrl);

    // Обрабатываем с помощью sharp
    const processed = await sharp(imageBuffer)
      .resize(width, height, {
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality })
      .toBuffer();

    // Сохраняем обработанное изображение
    const file = await strapi.plugins.upload.services.upload.upload({
      data: {},
      files: {
        file: {
          name: `processed-${Date.now()}.jpg`,
          type: 'image/jpeg',
          size: processed.length,
          stream: processed,
        }
      }
    });

    return file[0];
  },

  async calculateExperienceYears(expString) {
    // "23 Years" -> 23
    const match = expString.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  },
});
```

---

### 4. Middleware (Промежуточное ПО)

**Что это:** Логика, которая выполняется для всех запросов.

**Где находятся:** `backend/src/middlewares/` или `backend/config/middlewares.ts`

**Пример: Middleware для логирования**

```typescript
// backend/src/middlewares/logging.ts

export default (config, { strapi }) => {
  return async (ctx, next) => {
    const start = Date.now();

    await next();

    const duration = Date.now() - start;
    strapi.log.info(`${ctx.method} ${ctx.url} - ${duration}ms`);
  };
};
```

---

### 5. Плагины для обработки изображений

**Готовые решения:**

#### Sharp Plugin (рекомендуется)
```bash
cd backend
npm install sharp
```

**Использование в lifecycle:**

```typescript
// backend/src/api/team-member/content-types/team-member/lifecycles.ts
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export default {
  async afterCreate(event) {
    const { result } = event;

    if (result.image?.url) {
      const imagePath = path.join(
        strapi.dirs.static.public,
        result.image.url
      );

      // Проверяем что файл существует
      if (fs.existsSync(imagePath)) {
        // Читаем изображение
        const imageBuffer = fs.readFileSync(imagePath);

        // Создаем миниатюру
        const thumbnail = await sharp(imageBuffer)
          .resize(400, 400, { fit: 'cover' })
          .jpeg({ quality: 80 })
          .toBuffer();

        // Сохраняем миниатюру
        const thumbnailPath = imagePath.replace(
          path.extname(imagePath),
          '_thumb.jpg'
        );
        fs.writeFileSync(thumbnailPath, thumbnail);

        // Обновляем запись с миниатюрой
        await strapi.entityService.update(
          'api::team-member.team-member',
          result.id,
          {
            data: {
              thumbnail: thumbnailPath.replace(
                strapi.dirs.static.public,
                ''
              )
            }
          }
        );
      }
    }
  },
};
```

---

## 🎯 Практический пример: Автоматическая обработка изображений

### Шаг 1: Установить Sharp

```bash
cd backend
npm install sharp
```

### Шаг 2: Создать lifecycle hook

```typescript
// backend/src/api/team-member/content-types/team-member/lifecycles.ts

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export default {
  async afterCreate(event) {
    await processImage(event.result);
  },

  async afterUpdate(event) {
    await processImage(event.result);
  },
};

async function processImage(member) {
  if (!member.image?.url) return;

  try {
    const imagePath = path.join(
      strapi.dirs.static.public,
      member.image.url
    );

    if (!fs.existsSync(imagePath)) return;

    const imageBuffer = fs.readFileSync(imagePath);

    // Создаем версии разных размеров
    const sizes = [
      { name: 'thumb', width: 400, height: 400 },
      { name: 'medium', width: 800, height: 800 },
      { name: 'large', width: 1200, height: 1200 },
    ];

    for (const size of sizes) {
      const resized = await sharp(imageBuffer)
        .resize(size.width, size.height, {
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 85 })
        .toBuffer();

      const outputPath = imagePath.replace(
        path.extname(imagePath),
        `_${size.name}.jpg`
      );

      fs.writeFileSync(outputPath, resized);
    }

    strapi.log.info(`Processed image for team member ${member.id}`);
  } catch (error) {
    strapi.log.error('Image processing error:', error);
  }
}
```

---

## 📚 Другие примеры кастомной логики

### Вычисления при сохранении

```typescript
// backend/src/api/team-member/content-types/team-member/lifecycles.ts

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    // Автоматически вычисляем опыт в годах
    if (data.exp) {
      const years = parseInt(data.exp.match(/\d+/)?.[0] || '0');
      data.experienceYears = years;
    }

    // Генерируем slug из имени
    if (data.name && !data.slug) {
      data.slug = data.name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
    }
  },
};
```

### Валидация данных

```typescript
export default {
  async beforeCreate(event) {
    const { data } = event.params;

    // Валидация
    if (!data.name || data.name.length < 2) {
      throw new Error('Name must be at least 2 characters');
    }

    if (data.exp && !data.exp.match(/\d+\s*Years?/)) {
      throw new Error('Experience must be in format "X Years"');
    }
  },
};
```

### Отправка уведомлений

```typescript
export default {
  async afterCreate(event) {
    const { result } = event;

    // Отправляем email уведомление
    await strapi.plugins['email'].services.email.send({
      to: 'admin@example.com',
      subject: 'New team member added',
      text: `New team member: ${result.name}`,
    });
  },
};
```

---

## 🔌 Плагины для обработки изображений

### 1. Sharp (рекомендуется)
```bash
npm install sharp
```
- Быстрая обработка
- Много форматов
- Хорошая документация

### 2. Jimp (альтернатива)
```bash
npm install jimp
```
- Чистый JavaScript
- Нет нативных зависимостей

### 3. ImageMagick (через gm)
```bash
npm install gm
```
- Мощный, но требует установки ImageMagick

---

## 📁 Структура файлов для кастомной логики

```
backend/src/api/team-member/
├── content-types/
│   └── team-member/
│       ├── schema.json          # Схема Content Type
│       └── lifecycles.ts        # ← Lifecycle hooks здесь
├── controllers/
│   └── team-member.ts           # ← Custom controllers здесь
├── services/
│   └── team-member.ts            # ← Custom services здесь
└── routes/
    └── team-member.ts            # ← Custom routes здесь
```

---

## 🎓 Рекомендации

1. **Lifecycle hooks** - для автоматической обработки при создании/обновлении
2. **Custom services** - для переиспользуемой бизнес-логики
3. **Custom controllers** - для кастомных API endpoints
4. **Middleware** - для логики, которая нужна для всех запросов

---

## ⚠️ Важно

- После изменения lifecycle hooks нужно **перезапустить Strapi**
- Изменения в `lifecycles.ts` применяются сразу после перезапуска
- Используй `strapi.log` для логирования
- Обрабатывай ошибки с try/catch

---

**Нужна помощь с конкретной задачей? Скажи что именно хочешь сделать! 🚀**





