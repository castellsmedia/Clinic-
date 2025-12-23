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

