import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';

/**
 * React Query Client
 *
 * QueryClient управляет кэшированием и состоянием API запросов.
 *
 * defaultOptions настраивает поведение по умолчанию:
 * - queries: настройки для всех запросов
 *   - staleTime: 5 минут - данные считаются свежими 5 минут (не делаем повторные запросы)
 *   - refetchOnWindowFocus: false - не обновлять данные при фокусе окна
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 минут
      refetchOnWindowFocus: false,
    },
  },
});

const rootElement = document.getElementById('root');
console.log("Found root element:", rootElement);
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
console.log("Root created, rendering app...");

/**
 * QueryClientProvider оборачивает приложение и предоставляет
 * QueryClient всем компонентам через Context API
 */
root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);