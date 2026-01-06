/**
 * Утилита для маппинга названий иконок FAQ из Strapi в компоненты lucide-react
 */

import {
  Wallet,
  ShieldCheck,
  Clock,
  BadgeCheck,
  LucideIcon
} from 'lucide-react';

/**
 * Маппинг названий иконок в компоненты
 */
const iconMap: Record<string, LucideIcon> = {
  'Wallet': Wallet,
  'wallet': Wallet,
  'ShieldCheck': ShieldCheck,
  'shield-check': ShieldCheck,
  'shield': ShieldCheck,
  'Clock': Clock,
  'clock': Clock,
  'BadgeCheck': BadgeCheck,
  'badge-check': BadgeCheck,
  'badge': BadgeCheck,
};

/**
 * Получить компонент иконки по названию
 */
export const getFAQIcon = (iconName: string | undefined): LucideIcon | null => {
  if (!iconName) return null;
  return iconMap[iconName] || null;
};

/**
 * Получить цвет по умолчанию, если не указан
 */
export const getFAQDefaultColor = (index: number): string => {
  const colors = [
    '#00B67A', // зеленый
    '#1866B9', // синий
    '#E30613', // красный
    '#FDC506', // желтый
  ];
  return colors[index % colors.length];
};




