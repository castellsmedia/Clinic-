/**
 * Strapi API Client
 *
 * Этот файл содержит клиент для работы с Strapi CMS API.
 *
 * Что это делает:
 * - Создает настроенный экземпляр axios для запросов к Strapi
 * - Предоставляет удобные функции для получения данных
 * - Обрабатывает авторизацию через API Token
 */

import axios from 'axios';

// Получаем настройки из переменных окружения
// VITE_ префикс нужен для того, чтобы Vite сделал эти переменные доступными в коде
const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = import.meta.env.VITE_STRAPI_API_TOKEN;

/**
 * Базовый клиент для работы с Strapi API
 *
 * axios.create() создает настроенный экземпляр axios с базовыми параметрами:
 * - baseURL: автоматически добавляется к каждому запросу
 * - headers: добавляются к каждому запросу (авторизация, тип контента)
 */
export const strapiApi = axios.create({
  baseURL: `${STRAPI_URL}/api`,  // Базовый URL для всех запросов к API
  headers: {
    // Bearer токен - стандартный способ авторизации в HTTP
    // Если токен есть, добавляем его, иначе undefined (для публичных запросов)
    'Authorization': API_TOKEN ? `Bearer ${API_TOKEN}` : undefined,
    'Content-Type': 'application/json',
  },
});

/**
 * Типы для данных из Strapi
 *
 * Strapi возвращает данные в формате:
 * {
 *   data: [...],  // массив или объект данных
 *   meta: {...}   // метаданные (пагинация и т.д.)
 * }
 */
export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

/**
 * Формат одной записи из Strapi
 *
 * Strapi оборачивает данные в объект с id и attributes:
 * {
 *   id: 1,
 *   attributes: {
 *     title: "...",
 *     description: "...",
 *     ...
 *   }
 * }
 */
export interface StrapiEntity<T> {
  id: number;
  attributes: T;
}

/**
 * Тип для Service (услуги)
 */
export interface Service {
  title: string;
  description: string;
  icon?: string;
  category: 'kitchen' | 'laundry';
  slug: string;
  price?: number;
  image?: {
    data: {
      attributes: {
        url: string;
      };
    } | null;
  };
}

/**
 * Сервисы для работы с данными из Strapi
 */
export const strapiServices = {
  /**
   * Получить все услуги
   *
   * populate=* означает получить все связанные данные (например, изображения)
   * sort=createdAt:desc сортирует по дате создания (новые сначала)
   */
  async getServices() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<Service>[]>>(
      '/services?populate=*&sort=createdAt:desc'
    );
    return response.data;
  },

  /**
   * Получить одну услугу по ID
   */
  async getService(id: number) {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<Service>>>(
      `/services/${id}?populate=*`
    );
    return response.data;
  },

  /**
   * Получить услуги по категории
   */
  async getServicesByCategory(category: 'kitchen' | 'laundry') {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<Service>[]>>(
      `/services?filters[category][$eq]=${category}&populate=*&sort=createdAt:desc`
    );
    return response.data;
  },
};

/**
 * Тип для TeamMember (член команды)
 */
export interface TeamMember {
  name: string;
  role: string;
  image?: {
    data: {
      attributes: {
        url: string;
      };
    } | null;
  };
  specialty: string;
  exp: string;
  memberId?: string; // UNIT-01, HQ-LEAD и т.д. (НЕ id - это зарезервировано в Strapi)
  order?: number; // для сортировки
}

/**
 * Сервисы для работы с командой
 */
export const strapiTeam = {
  /**
   * Получить всех членов команды
   */
  async getTeamMembers() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<TeamMember>[]>>(
      '/team-members?populate=*&sort=order:asc'
    );
    return response.data;
  },
};

/**
 * Тип для FAQ (вопрос-ответ)
 */
export interface FAQ {
  question: string;
  answer: string;
  icon?: string; // название иконки
  color?: string; // hex цвет
  order?: number; // для сортировки
}

/**
 * Сервисы для работы с FAQ
 */
export const strapiFAQ = {
  /**
   * Получить все FAQ
   */
  async getFAQs() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<FAQ>[]>>(
      '/faqs?populate=*&sort=order:asc'
    );
    return response.data;
  },
};

/**
 * Тип для Hero секции (заголовки главной страницы)
 */
export interface Hero {
  titleLine1?: string; // "THE CLINIC"
  titleLine2?: string; // "FOR YOUR"
  titleLine3?: string; // "APPLIANCES"
  subtitle?: string; // Markdown текст: "We diagnose & cure...\n\n**Licensed. Expert. Same-Day.**"
}

/**
 * Сервисы для работы с Hero секцией
 * Hero создан как Collection Type, поэтому используется endpoint /heroes
 */
export const strapiHero = {
  /**
   * Получить настройки Hero секции (первый опубликованный элемент)
   */
  async getHero() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<Hero>[]>>(
      '/heroes?populate=*&pagination[limit]=1&sort=id:desc'
    );

    if (response.data.data && response.data.data.length > 0) {
      return {
        data: response.data.data[0],
      };
    }

    return { data: null };
  },
};

/**
 * Тип для рейтингов платформ
 */
export interface Rating {
  platform: string; // 'total' | 'google' | 'facebook' | 'yelp' | 'angi'
  rating: string; // "5.0", "4.9" и т.д.
  reviews: string; // "2,500+", "1,908+" и т.д.
  stars?: number; // Количество звёзд (по умолчанию 5)
  order?: number; // Порядок отображения
  image?: any; // Изображение (Media)
}

/**
 * Тип для настроек рейтингов
 */
export interface RatingsConfig {
  totalRating?: string; // "5.0"
  totalReviews?: string; // "2,500+ reviews"
}

/**
 * Сервисы для работы с рейтингами
 */
export const strapiRatings = {
  /**
   * Получить рейтинги платформ (Collection Type)
   */
  async getRatings() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<Rating>[]>>(
      '/ratings?populate=*&sort=order:asc'
    );
    return response.data;
  },

  /**
   * Получить настройки рейтингов (Collection Type)
   */
  async getRatingsConfig() {
    const response = await strapiApi.get<StrapiResponse<StrapiEntity<RatingsConfig>[]>>(
      '/ratings-configs?populate=*&pagination[limit]=1&sort=id:desc'
    );

    // Возвращаем первый элемент из массива
    if (response.data.data && response.data.data.length > 0) {
      return {
        data: response.data.data[0],
      };
    }

    return { data: null };
  },
};

