/**
 * Утилита для маппинга названий иконок из Strapi в компоненты lucide-react
 */

import {
  Refrigerator,
  Flame,
  Utensils,
  WashingMachine,
  LucideIcon,
  Wrench,
  Zap
} from 'lucide-react';

/**
 * Маппинг названий иконок в компоненты
 */
const iconMap: Record<string, LucideIcon> = {
  'Refrigerator': Refrigerator,
  'refrigerator': Refrigerator,
  'Flame': Flame,
  'flame': Flame,
  'Cooking': Flame,
  'cooking': Flame,
  'Utensils': Utensils,
  'utensils': Utensils,
  'Dishwashers': Utensils,
  'dishwashers': Utensils,
  'WashingMachine': WashingMachine,
  'washing-machine': WashingMachine,
  'WashingMachine': WashingMachine,
  'Laundry': WashingMachine,
  'laundry': WashingMachine,
  'Wrench': Wrench,
  'wrench': Wrench,
  'Zap': Zap,
  'zap': Zap,
};

/**
 * Получить компонент иконки по названию
 */
export const getIcon = (iconName: string | undefined): LucideIcon | null => {
  if (!iconName) return null;
  return iconMap[iconName] || null;
};

/**
 * Получить цвет акцента по категории
 */
export const getCategoryColor = (category: 'kitchen' | 'laundry'): string => {
  switch (category) {
    case 'kitchen':
      return '#E30613'; // Красный для кухни
    case 'laundry':
      return '#FDC506'; // Желтый для прачечной
    default:
      return '#1D1D1B';
  }
};

/**
 * Получить цвет фона по категории
 */
export const getCategoryBgClass = (category: 'kitchen' | 'laundry'): string => {
  switch (category) {
    case 'kitchen':
      return 'bg-[#F0F7FF] border border-[#1866B9]/20';
    case 'laundry':
      return 'bg-[#FFFBE6] border border-[#FDC506]/20';
    default:
      return 'bg-white border border-gray-200';
  }
};






