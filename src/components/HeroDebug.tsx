/**
 * Временный компонент для отладки Hero данных
 * Можно удалить после проверки
 */

import { useHero } from '../hooks/useHero';

export const HeroDebug = () => {
  const { hero, isLoading, error, isError } = useHero();

  if (isLoading) return <div>Загрузка...</div>;
  if (isError) return <div>Ошибка: {String(error)}</div>;

  return (
    <div style={{ position: 'fixed', top: 10, right: 10, background: 'white', padding: '20px', border: '2px solid red', zIndex: 9999, maxWidth: '400px', fontSize: '12px' }}>
      <h3>Hero Debug:</h3>
      <div><strong>titleLine1:</strong> {hero.titleLine1}</div>
      <div><strong>titleLine2:</strong> {hero.titleLine2}</div>
      <div><strong>titleLine3:</strong> {hero.titleLine3}</div>
      <div><strong>subtitle:</strong> <pre style={{ fontSize: '10px', overflow: 'auto', maxHeight: '200px' }}>{hero.subtitle}</pre></div>
      <div><strong>subtitle length:</strong> {hero.subtitle?.length || 0}</div>
    </div>
  );
};




