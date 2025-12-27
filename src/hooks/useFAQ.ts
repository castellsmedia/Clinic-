/**
 * Custom hook для работы с FAQ из Strapi
 */

import { useQuery } from '@tanstack/react-query';
import { strapiFAQ, StrapiEntity, FAQ } from '../api/strapi';

/**
 * Безопасно получает значение из FAQ (поддерживает разные форматы Strapi)
 */
const getFAQValue = (faq: any, field: string): any => {
  if (faq.attributes && faq.attributes[field] !== undefined) {
    return faq.attributes[field];
  }
  if (faq[field] !== undefined) {
    return faq[field];
  }
  return null;
};

// Импортируем функцию для дефолтного цвета
import { getFAQDefaultColor } from '../utils/faqIconMapper';

/**
 * Преобразует данные из Strapi в удобный формат для компонентов
 */
const transformFAQ = (faq: any, index: number) => {
  return {
    id: faq.id || index,
    question: getFAQValue(faq, 'question') || '',
    answer: getFAQValue(faq, 'answer') || '',
    icon: getFAQValue(faq, 'icon') || '',
    color: getFAQValue(faq, 'color') || getFAQDefaultColor(index),
    order: getFAQValue(faq, 'order') || faq.id || index,
  };
};

/**
 * Хук для получения всех FAQ
 */
export const useFAQ = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['faqs'],
    queryFn: () => strapiFAQ.getFAQs(),
  });

  // Преобразуем данные из Strapi формата в удобный формат
  const faqs = data?.data
    ? data.data.map((faq, index) => transformFAQ(faq, index))
    : [];

  return {
    faqs,
    isLoading,
    error,
    isError,
  };
};

