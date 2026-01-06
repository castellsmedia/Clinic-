/**
 * Custom hook для работы с услугами из Strapi
 *
 * Этот хук:
 * - Использует React Query для кэширования данных
 * - Предоставляет удобный интерфейс для получения услуг
 * - Обрабатывает состояния загрузки и ошибок
 */

import { useQuery } from '@tanstack/react-query';
import { strapiServices, StrapiEntity, Service } from '../api/strapi';

/**
 * Безопасно получает значение из service (поддерживает разные форматы Strapi)
 */
const getServiceValue = (service: any, field: string): any => {
  if (service.attributes && service.attributes[field] !== undefined) {
    return service.attributes[field];
  }
  if (service[field] !== undefined) {
    return service[field];
  }
  return null;
};

/**
 * Преобразует данные из Strapi в удобный формат для компонентов
 */
const transformService = (service: any) => {
  return {
    id: service.id,
    title: getServiceValue(service, 'title') || '',
    description: getServiceValue(service, 'description') || '',
    icon: getServiceValue(service, 'icon') || '',
    category: getServiceValue(service, 'category') as 'kitchen' | 'laundry' || 'kitchen',
    slug: getServiceValue(service, 'slug') || '',
    price: getServiceValue(service, 'price') || undefined,
  };
};

/**
 * Хук для получения всех услуг
 */
export const useServices = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['services'],
    queryFn: () => strapiServices.getServices(),
  });

  // Преобразуем данные из Strapi формата в удобный формат
  const services = data?.data
    ? data.data.map(transformService)
    : [];

  return {
    services,
    isLoading,
    error,
    isError,
  };
};

/**
 * Хук для получения услуг по категории
 */
export const useServicesByCategory = (category: 'kitchen' | 'laundry') => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['services', category],
    queryFn: () => strapiServices.getServicesByCategory(category),
  });

  const services = data?.data
    ? data.data.map(transformService)
    : [];

  return {
    services,
    isLoading,
    error,
    isError,
  };
};






