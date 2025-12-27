/**
 * Custom hook для работы с Hero секцией из Strapi
 */

import { useQuery } from '@tanstack/react-query';
import { strapiHero } from '../api/strapi';

/**
 * Безопасно получает значение из Hero (поддерживает разные форматы Strapi)
 * Для Rich text полей обрабатывает разные форматы (строка, HTML, Markdown или объект)
 */
const getHeroValue = (hero: any, field: string): string => {
  let value: any;

  // Проверяем разные форматы Strapi (v4 и v5)
  if (hero?.attributes && hero.attributes[field] !== undefined) {
    value = hero.attributes[field];
  } else if (hero?.data?.attributes && hero.data.attributes[field] !== undefined) {
    value = hero.data.attributes[field];
  } else if (hero?.[field] !== undefined) {
    value = hero[field];
  } else {
    return '';
  }

  // Если значение null или undefined, возвращаем пустую строку
  if (value === null || value === undefined) {
    return '';
  }

  // Для Rich text: обрабатываем разные форматы
  if (typeof value === 'object') {
    // Strapi Rich text может быть объектом с полем markdown
    if (value.markdown !== undefined) {
      return String(value.markdown);
    }
    // Или может быть объект с HTML
    if (value.html !== undefined) {
      return String(value.html);
    }
    // Или может быть массив (blocks format)
    if (Array.isArray(value)) {
      // Преобразуем блоки в markdown (упрощенная версия)
      return value.map((block: any) => block.content || '').join('\n\n');
    }
    // Если это объект с toString, используем его
    if (value.toString && typeof value.toString === 'function') {
      return value.toString();
    }
    // В крайнем случае преобразуем в строку
    return JSON.stringify(value);
  }

  // Если это строка, возвращаем как есть
  return String(value);
};

/**
 * Значения по умолчанию для Hero секции
 * subtitle использует Markdown формат
 */
const defaultHero = {
  titleLine1: 'THE CLINIC',
  titleLine2: 'FOR YOUR',
  titleLine3: 'APPLIANCES',
  subtitle: 'We diagnose & cure Refrigerators, Ovens, Washers & Dryers.\n\n**Licensed. Expert. Same-Day.**',
};

/**
 * Хук для получения настроек Hero секции
 */
export const useHero = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['hero'],
    queryFn: () => strapiHero.getHero(),
    retry: false,
  });

  const rawData = data?.data || null;

  const heroData = rawData
    ? {
      titleLine1: getHeroValue(rawData, 'titleLine1') || defaultHero.titleLine1,
      titleLine2: getHeroValue(rawData, 'titleLine2') || defaultHero.titleLine2,
      titleLine3: getHeroValue(rawData, 'titleLine3') || defaultHero.titleLine3,
      subtitle: getHeroValue(rawData, 'subtitle') || defaultHero.subtitle,
    }
    : defaultHero;

  return {
    hero: heroData,
    isLoading,
    error,
    isError,
  };
};

