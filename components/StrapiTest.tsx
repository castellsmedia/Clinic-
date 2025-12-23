/**
 * Тестовый компонент для проверки связи React ↔ Strapi
 *
 * Этот компонент:
 * 1. Делает запрос к Strapi API для получения услуг
 * 2. Показывает состояние загрузки
 * 3. Отображает данные или ошибку
 * 4. Помогает убедиться что всё работает правильно
 */

import { useQuery } from '@tanstack/react-query';
import { strapiServices, StrapiEntity, Service } from '../src/api/strapi';

export const StrapiTest: React.FC = () => {
  /**
   * useQuery - хук из React Query для работы с API
   *
   * Параметры:
   * - queryKey: уникальный ключ для кэширования ['services']
   * - queryFn: функция которая делает запрос
   *
   * Возвращает:
   * - data: данные из API
   * - isLoading: идет ли загрузка
   * - error: ошибка если есть
   * - isError: есть ли ошибка
   */
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['services'],
    queryFn: () => strapiServices.getServices(),
  });

  // Состояние загрузки
  if (isLoading) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        background: '#f5f5f5',
        borderRadius: '8px',
        margin: '20px'
      }}>
        <div style={{ fontSize: '18px', marginBottom: '10px' }}>⏳</div>
        <div>Загрузка данных из Strapi...</div>
      </div>
    );
  }

  // Состояние ошибки
  if (isError) {
    return (
      <div style={{
        padding: '40px',
        background: '#fee',
        borderRadius: '8px',
        margin: '20px',
        border: '2px solid #fcc'
      }}>
        <h2 style={{ color: '#c00', marginBottom: '10px' }}>❌ Ошибка подключения к Strapi</h2>
        <p style={{ color: '#800' }}>Не удалось загрузить данные из Strapi.</p>
        <details style={{ marginTop: '20px' }}>
          <summary style={{ cursor: 'pointer', color: '#666' }}>Детали ошибки:</summary>
          <pre style={{
            marginTop: '10px',
            padding: '10px',
            background: '#fff',
            borderRadius: '4px',
            overflow: 'auto'
          }}>
            {error instanceof Error ? error.message : String(error)}
          </pre>
        </details>
        <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
          <strong>Проверь:</strong>
          <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
            <li>Strapi запущен на http://localhost:1337</li>
            <li>API Token добавлен в .env.local</li>
            <li>Permissions настроены в Strapi (Public → Service → find)</li>
            <li>CORS настроен правильно</li>
          </ul>
        </div>
      </div>
    );
  }

  // Получаем массив услуг из ответа Strapi
  // Безопасно обрабатываем данные, так как структура может отличаться
  const services: any[] = data?.data || [];

  // Функция для безопасного получения значения
  const getServiceValue = (service: any, path: string) => {
    try {
      // Пробуем разные варианты структуры данных
      if (service.attributes && service.attributes[path]) {
        return service.attributes[path];
      }
      if (service[path]) {
        return service[path];
      }
      return null;
    } catch {
      return null;
    }
  };

  // Успешная загрузка
  return (
    <div style={{
      padding: '40px',
      background: '#f5f5f5',
      borderRadius: '8px',
      margin: '20px'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#1D1D1B' }}>
        ✅ Strapi Connection Test - Успешно!
      </h2>

      <div style={{
        background: '#e8f5e9',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px',
        border: '2px solid #4caf50'
      }}>
        <strong>Количество услуг из Strapi:</strong> {services.length}
      </div>

      {services.length > 0 ? (
        <div>
          <h3 style={{ marginBottom: '15px' }}>Услуги из Strapi:</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {services.map((service, index) => {
              // Безопасно получаем значения
              const title = getServiceValue(service, 'title') || service.attributes?.title || service.title || 'Нет названия';
              const description = getServiceValue(service, 'description') || service.attributes?.description || service.description || 'Нет описания';
              const category = getServiceValue(service, 'category') || service.attributes?.category || service.category || 'N/A';
              const slug = getServiceValue(service, 'slug') || service.attributes?.slug || service.slug || 'N/A';
              const id = service.id || index;

              return (
                <div
                  key={id}
                  style={{
                    padding: '20px',
                    background: 'white',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  <h4 style={{
                    marginBottom: '10px',
                    color: '#1D1D1B',
                    fontSize: '18px'
                  }}>
                    {title}
                  </h4>
                  <p style={{
                    marginBottom: '10px',
                    color: '#666',
                    lineHeight: '1.6'
                  }}>
                    {description}
                  </p>
                  <div style={{
                    display: 'flex',
                    gap: '15px',
                    fontSize: '14px',
                    color: '#888'
                  }}>
                    <span>
                      <strong>Категория:</strong> {category}
                    </span>
                    <span>
                      <strong>Slug:</strong> {slug}
                    </span>
                    <span>
                      <strong>ID:</strong> {id}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{
          padding: '20px',
          background: '#fff3cd',
          borderRadius: '8px',
          border: '1px solid #ffc107'
        }}>
          <p>Услуги не найдены. Создай их в Strapi админ-панели:</p>
          <ol style={{ marginTop: '10px', paddingLeft: '20px' }}>
            <li>Открой Content Manager → Service</li>
            <li>Нажми "Create new entry"</li>
            <li>Заполни поля и нажми "Save" → "Publish"</li>
          </ol>
        </div>
      )}

      {/* Отладочная информация (JSON) */}
      <details style={{ marginTop: '30px' }}>
        <summary style={{
          cursor: 'pointer',
          color: '#666',
          fontSize: '14px',
          marginBottom: '10px'
        }}>
          🔍 Показать JSON ответ от Strapi (для отладки)
        </summary>
        <pre style={{
          marginTop: '10px',
          padding: '15px',
          background: '#fff',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '12px',
          maxHeight: '400px'
        }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      </details>
    </div>
  );
};

