/**
 * Custom hook для работы с рейтингами из Strapi
 */

import { useQuery } from '@tanstack/react-query';
import { strapiRatings, Rating, RatingsConfig } from '../api/strapi';

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

/**
 * Безопасно получает значение из рейтинга
 */
const getRatingValue = (rating: any, field: string): any => {
  if (rating?.attributes && rating.attributes[field] !== undefined) {
    return rating.attributes[field];
  }
  if (rating?.[field] !== undefined) {
    return rating[field];
  }
  return null;
};

/**
 * Получает URL изображения из Strapi Media поля
 */
const getImageUrl = (image: any): string | null => {
  if (!image) return null;

  // Если image - это массив (Strapi иногда возвращает массив даже для Single media)
  if (Array.isArray(image)) {
    if (image.length === 0) return null;
    image = image[0]; // Берем первый элемент
  }

  // Strapi v5 format: image.url
  if (image.url) {
    return image.url.startsWith('http') ? image.url : `${STRAPI_URL}${image.url.startsWith('/') ? image.url : '/' + image.url}`;
  }

  // Strapi v4 format: image.data.attributes.url
  if (image.data?.attributes?.url) {
    return image.data.attributes.url.startsWith('http')
      ? image.data.attributes.url
      : `${STRAPI_URL}${image.data.attributes.url.startsWith('/') ? image.data.attributes.url : '/' + image.data.attributes.url}`;
  }

  // Еще один вариант: image.attributes?.url
  if (image.attributes?.url) {
    return image.attributes.url.startsWith('http')
      ? image.attributes.url
      : `${STRAPI_URL}${image.attributes.url.startsWith('/') ? image.attributes.url : '/' + image.attributes.url}`;
  }

  // Если это строка
  if (typeof image === 'string') {
    return image.startsWith('http') ? image : `${STRAPI_URL}${image.startsWith('/') ? image : '/' + image}`;
  }

  return null;
};

/**
 * Значения по умолчанию для рейтингов
 */
const defaultRatings: (Rating & { image?: string | null })[] = [
  { platform: 'google', rating: '4.9', reviews: '1,908+', stars: 5, order: 1, image: null },
  { platform: 'facebook', rating: '4.9', reviews: '274+', stars: 5, order: 2, image: null },
  { platform: 'yelp', rating: '4.9', reviews: '137+', stars: 5, order: 3, image: null },
  { platform: 'angi', rating: '4.8', reviews: '500+', stars: 5, order: 4, image: null },
];

const defaultConfig: RatingsConfig = {
  totalRating: '5.0',
  totalReviews: '2,500+ reviews',
};

/**
 * Хук для получения рейтингов платформ
 */
export const useRatings = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['ratings'],
    queryFn: () => strapiRatings.getRatings(),
    retry: false,
  });

  const ratings = data?.data
    ? data.data.map((rating) => {
      const imageValue = getRatingValue(rating, 'image');
      return {
        platform: getRatingValue(rating, 'platform') || '',
        rating: getRatingValue(rating, 'rating') || '',
        reviews: getRatingValue(rating, 'reviews') || '',
        stars: getRatingValue(rating, 'stars') || 5,
        order: getRatingValue(rating, 'order') || rating.id || 0,
        image: getImageUrl(imageValue),
      };
    }).sort((a, b) => (a.order || 0) - (b.order || 0))
    : defaultRatings;

  return {
    ratings,
    isLoading,
    error,
    isError,
  };
};

/**
 * Хук для получения настроек рейтингов (Total Rating)
 */
export const useRatingsConfig = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['ratings-config'],
    queryFn: () => strapiRatings.getRatingsConfig(),
    retry: false,
  });

  // Для Collection Type данные приходят как data.data (первый элемент массива)
  let rawData: any = null;
  if (data?.data) {
    rawData = data.data;
  }

  const config: RatingsConfig = rawData
    ? {
      totalRating: getRatingValue(rawData, 'totalRating') || defaultConfig.totalRating,
      totalReviews: getRatingValue(rawData, 'totalReviews') || defaultConfig.totalReviews,
    }
    : defaultConfig;

  return {
    config,
    isLoading,
    error,
    isError,
  };
};

