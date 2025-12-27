import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';

/**
 * Интерфейс для уведомления о бронировании
 */
interface LiveNotification {
  id: number;
  name: string;
  location: string;
  service: string;
  order?: number;
}

/**
 * Мок-данные уведомлений (15-20 записей)
 */
const notifications: LiveNotification[] = [
  { id: 1, name: "Sarah J.", location: "Studio City", service: "Washer Fix", order: 1 },
  { id: 2, name: "Michael R.", location: "Sherman Oaks", service: "Refrigerator Repair", order: 2 },
  { id: 3, name: "David L.", location: "Encino", service: "Oven Maintenance", order: 3 },
  { id: 4, name: "Jessica M.", location: "Burbank", service: "Dryer Repair", order: 4 },
  { id: 5, name: "Robert K.", location: "Glendale", service: "Dishwasher Service", order: 5 },
  { id: 6, name: "Elena P.", location: "Beverly Hills", service: "Sub-Zero Repair", order: 6 },
  { id: 7, name: "Tom H.", location: "North Hollywood", service: "Range Repair", order: 7 },
  { id: 8, name: "Maria G.", location: "West Hollywood", service: "Ice Maker Fix", order: 8 },
  { id: 9, name: "James W.", location: "Santa Monica", service: "Washing Machine Repair", order: 9 },
  { id: 10, name: "Lisa T.", location: "Culver City", service: "Dryer Vent Cleaning", order: 10 },
  { id: 11, name: "Chris B.", location: "Marina del Rey", service: "Refrigerator Compressor", order: 11 },
  { id: 12, name: "Amanda S.", location: "Venice", service: "Oven Igniter Replacement", order: 12 },
  { id: 13, name: "Daniel M.", location: "Brentwood", service: "Dishwasher Pump Repair", order: 13 },
  { id: 14, name: "Rachel K.", location: "Westwood", service: "Washer Drain Issue", order: 14 },
  { id: 15, name: "Kevin P.", location: "Bel Air", service: "Viking Range Service", order: 15 },
  { id: 16, name: "Nicole L.", location: "Pacific Palisades", service: "Dryer Belt Replacement", order: 16 },
  { id: 17, name: "Brian F.", location: "Malibu", service: "Refrigerator Coil Cleaning", order: 17 },
  { id: 18, name: "Samantha D.", location: "Topanga", service: "Oven Temperature Sensor", order: 18 },
  { id: 19, name: "Ryan C.", location: "Calabasas", service: "Washer Motor Repair", order: 19 },
  { id: 20, name: "Emily R.", location: "Woodland Hills", service: "Dishwasher Leak Fix", order: 20 },
];

/**
 * Ключ для localStorage
 */
const STORAGE_KEY = 'shownNotifications';

/**
 * Получить список показанных ID из localStorage
 */
const getShownIds = (): number[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

/**
 * Сохранить ID показанного уведомления
 */
const markAsShown = (id: number): void => {
  try {
    const shown = getShownIds();
    if (!shown.includes(id)) {
      shown.push(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shown));
    }
  } catch {
    // Игнорируем ошибки localStorage
  }
};

/**
 * Проверить, все ли уведомления показаны
 */
const areAllShown = (): boolean => {
  const shown = getShownIds();
  return shown.length >= notifications.length;
};

/**
 * Сбросить список показанных (начать заново)
 */
const resetShown = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Игнорируем ошибки
  }
};

/**
 * Получить непоказанные уведомления
 */
const getUnshownNotifications = (): LiveNotification[] => {
  const shown = getShownIds();
  return notifications.filter(n => !shown.includes(n.id));
};

export const LiveBookings: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<LiveNotification | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Начальная задержка перед первым показом (5 секунд)
    const initialTimeout = setTimeout(() => {
      triggerNotification();
    }, 5000);

    const triggerNotification = () => {
      // Очищаем предыдущие таймеры
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);

      // Проверяем, все ли уведомления показаны
      if (areAllShown()) {
        // Сбрасываем и начинаем заново
        resetShown();
      }

      // Получаем непоказанные уведомления
      const unshown = getUnshownNotifications();

      if (unshown.length === 0) {
        // Если нет непоказанных (не должно случиться, но на всякий случай)
        resetShown();
        const allUnshown = getUnshownNotifications();
        if (allUnshown.length > 0) {
          showNotification(allUnshown);
        }
      } else {
        showNotification(unshown);
      }
    };

    const showNotification = (availableNotifications: LiveNotification[]) => {
      // Выбираем случайное уведомление из непоказанных
      const randomIndex = Math.floor(Math.random() * availableNotifications.length);
      const selected = availableNotifications[randomIndex];

      // Устанавливаем текущее уведомление и показываем
      setCurrentNotification(selected);
      setVisible(true);

      // Отмечаем как показанное
      markAsShown(selected.id);

      // Автоскрытие через 7 секунд
      hideTimeoutRef.current = setTimeout(() => {
        setVisible(false);
      }, 7000);

      // Следующее уведомление через 60 секунд
      timeoutRef.current = setTimeout(() => {
        triggerNotification();
      }, 60000);
    };

    return () => {
      if (initialTimeout) clearTimeout(initialTimeout);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  // Обработчик закрытия уведомления
  const handleClose = () => {
    setVisible(false);
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
  };

  if (!currentNotification) return null;

  return (
    <div
      className={`fixed bottom-24 left-4 md:bottom-6 md:left-6 z-40 transition-all duration-500 transform
        ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}
      onClick={handleClose}
    >
      <div className="bg-white/90 backdrop-blur-md border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.12)] rounded-2xl p-4 flex items-center gap-4 max-w-[300px] md:max-w-sm cursor-pointer hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-shadow">
        <div className="relative shrink-0">
            <div className="w-10 h-10 bg-[#E30613]/10 rounded-full flex items-center justify-center">
                <CheckCircle2 size={20} className="text-[#E30613]" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-white"></span>
            </span>
        </div>
        <div className="flex-1">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">Just Booked</div>
            <div className="text-sm font-bold text-[#1D1D1B] leading-tight">
                {currentNotification.name} in {currentNotification.location} booked <span className="text-[#1866B9]">{currentNotification.service}</span>
            </div>
            <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                <MapPin size={10} /> Local Technician Dispatched
            </div>
        </div>
      </div>
    </div>
  );
};