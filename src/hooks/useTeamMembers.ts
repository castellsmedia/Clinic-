/**
 * Custom hook для работы с членами команды из Strapi
 */

import { useQuery } from '@tanstack/react-query';
import { strapiTeam, StrapiEntity, TeamMember } from '../api/strapi';

/**
 * Безопасно получает значение из service (поддерживает разные форматы Strapi)
 */
const getTeamMemberValue = (member: any, field: string): any => {
  if (member.attributes && member.attributes[field] !== undefined) {
    return member.attributes[field];
  }
  if (member[field] !== undefined) {
    return member[field];
  }
  return null;
};

/**
 * Преобразует данные из Strapi в удобный формат для компонентов
 */
const transformTeamMember = (member: any) => {
  // Получаем URL изображения
  // В Strapi v5 структура изменилась - данные могут быть как с attributes, так и без
  let imageUrl = null;

  // Формат Strapi v5: image.url (прямой доступ, БЕЗ attributes)
  if (member.image?.url) {
    imageUrl = member.image.url;
  }
  // Формат Strapi v4: attributes.image.data.attributes.url (вложенная структура)
  else if (member.attributes?.image?.data?.attributes?.url) {
    imageUrl = member.attributes.image.data.attributes.url;
  }
  // Формат: image.data.attributes.url
  else if (member.image?.data?.attributes?.url) {
    imageUrl = member.image.data.attributes.url;
  }
  // Формат: attributes.image.url
  else if (member.attributes?.image?.url) {
    imageUrl = member.attributes.image.url;
  }
  // Формат: просто строка URL
  else if (member.attributes?.image && typeof member.attributes.image === 'string') {
    imageUrl = member.attributes.image;
  }

  // Получаем значения полей (поддерживаем оба формата - v4 и v5)
  const name = member.name || member.attributes?.name || '';
  const role = member.role || member.attributes?.role || '';
  const specialty = member.specialty || member.attributes?.specialty || '';
  const exp = member.exp || member.attributes?.exp || '';
  const memberId = member.memberId || member.attributes?.memberId || `member-${member.id}`;
  const order = member.order || member.attributes?.order || member.id || 0;

  return {
    id: memberId,
    name,
    role,
    image: imageUrl || '',
    specialty,
    exp,
    order,
  };
};

/**
 * Хук для получения всех членов команды
 */
export const useTeamMembers = () => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['team-members'],
    queryFn: () => strapiTeam.getTeamMembers(),
  });

  // Преобразуем данные из Strapi формата в удобный формат
  const teamMembers = data?.data
    ? data.data.map(transformTeamMember)
    : [];

  return {
    teamMembers,
    isLoading,
    error,
    isError,
  };
};

