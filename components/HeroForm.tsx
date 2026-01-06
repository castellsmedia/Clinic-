
import React, { useState } from 'react';
import { ArrowRight, MapPin, User, Phone, Mail, ShieldCheck, Flame, BadgeCheck } from 'lucide-react';

/**
 * Список разрешенных ZIP кодов для обслуживания
 */
const ALLOWED_ZIP_CODES = [
  90077,
  90290,
  91301,
  91302,
  91303,
  91304,
  91306,
  91307,
  91311,
  91316,
  91324,
  91325,
  91326,
  91330,
  91331,
  91335,
  91403,
  91405,
  91406,
  91411,
  91423,
  91436,
  91505,
  91601,
  91602,
  91604,
  91605,
  91606,
  91607,
  93021,
  93063,
  93065
];

/**
 * Форматирует телефонный номер в американский формат: (XXX) XXX-XXXX
 */
const formatPhoneNumber = (value: string): string => {
  // Убираем все нецифровые символы
  const phoneNumber = value.replace(/\D/g, '');

  // Ограничиваем до 10 цифр
  const phoneNumberLength = phoneNumber.length;
  if (phoneNumberLength < 4) return phoneNumber;
  if (phoneNumberLength < 7) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
  }
  return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
};

/**
 * Извлекает только цифры из телефонного номера
 */
const getPhoneDigits = (value: string): string => {
  return value.replace(/\D/g, '');
};

export const HeroForm: React.FC = () => {
  const [zipCode, setZipCode] = useState('');
  const [zipError, setZipError] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const digits = getPhoneDigits(input);

    // Ограничиваем до 10 цифр
    if (digits.length <= 10) {
      const formatted = formatPhoneNumber(input);
      setPhoneNumber(formatted);
    }
  };

  const handleZipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Разрешаем только цифры
    const digitsOnly = value.replace(/\D/g, '');

    // Ограничиваем длину до 5 цифр (стандартный ZIP код)
    const zipValue = digitsOnly.slice(0, 5);

    setZipCode(zipValue);

    // Очищаем ошибку при вводе
    if (zipError) {
      setZipError('');
    }
  };

  const validateZipCode = (zip: string): boolean => {
    const zipNum = parseInt(zip.trim(), 10);

    if (!zip.trim()) {
      setZipError('');
      return false; // Пустое поле не валидно, но ошибку не показываем (required field)
    }

    if (isNaN(zipNum)) {
      setZipError('Please enter a valid ZIP code');
      return false;
    }

    if (!ALLOWED_ZIP_CODES.includes(zipNum)) {
      setZipError('We do not serve this area. Please enter a ZIP code in our service area.');
      return false;
    }

    setZipError('');
    return true;
  };

  const handleZipBlur = () => {
    if (zipCode.trim()) {
      validateZipCode(zipCode);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация ZIP кода
    if (!validateZipCode(zipCode)) {
      return;
    }

    // Валидация обязательных полей
    if (!fullName.trim()) {
      return;
    }

    // Проверяем, что телефон содержит минимум 10 цифр
    const phoneDigits = getPhoneDigits(phoneNumber);
    if (phoneDigits.length < 10) {
      return;
    }

    // Email не обязателен, но если введен - проверяем формат
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return;
    }

    // Здесь логика отправки формы
    // Сохраняем телефон только с цифрами для отправки
    console.log('Form submitted:', {
      zipCode,
      fullName,
      phoneNumber: phoneDigits, // Отправляем только цифры
      email: email || null
    });
  };

  return (
    <div className="relative z-30 animate-fade-in-up delay-300 w-full max-w-md mx-auto lg:mr-0">

      <div className="bg-white/80 backdrop-blur-2xl rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-white/60 ring-1 ring-white/50 relative overflow-hidden">

        {/* Decorative top accent - SOLID COLORS */}
        <div className="absolute top-0 left-0 right-0 h-2 flex">
          <div className="w-1/3 bg-[#1866B9]"></div>
          <div className="w-1/3 bg-[#E30613]"></div>
          <div className="w-1/3 bg-[#FDC506]"></div>
        </div>

        {/* URGENCY TICKER BANNER - HIGH VISIBILITY */}
        <div className="bg-white border-2 border-[#E30613] rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 flex items-start gap-2 sm:gap-3 shadow-[0_4px_20px_-5px_rgba(227,6,19,0.3)] relative z-20">
          <div className="p-1 sm:p-1.5 bg-[#E30613] rounded-full text-white mt-0.5 shrink-0 animate-pulse">
            <Flame size={12} fill="white" className="sm:w-[14px] sm:h-[14px]" />
          </div>
          <div>
            <div className="text-[10px] sm:text-xs font-[900] text-[#E30613] uppercase tracking-wide mb-0.5">High Demand</div>
            <p className="text-[10px] sm:text-xs font-bold text-[#1D1D1B] leading-tight">
              Technicians are busy. Only <span className="text-[#E30613] font-black underline decoration-2 underline-offset-2">2 slots left</span> for today.
            </p>
          </div>
        </div>

        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#E30613]/10 text-[#E30613] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-2 sm:mb-3 border border-[#E30613]/20">
            <div className="w-1.5 h-1.5 bg-[#E30613] rounded-full animate-pulse"></div>
            Priority Dispatch
          </div>
          <h3 className="text-2xl sm:text-3xl font-[900] text-[#1D1D1B] leading-none mb-1.5 sm:mb-2">Check Availability</h3>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">Find a technician in your area now.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#E30613] transition-colors z-10 pointer-events-none">
                <MapPin size={20} />
              </div>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Zip Code"
                required
                value={zipCode}
                onChange={handleZipChange}
                onBlur={handleZipBlur}
                maxLength={5}
                className={`w-full bg-gray-50/80 border rounded-xl py-3 sm:py-4 pl-10 sm:pl-12 pr-4 text-sm sm:text-base text-[#1D1D1B] font-bold placeholder:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:bg-white transition-all shadow-sm ${zipError
                  ? 'border-[#E30613] focus:border-[#E30613] focus:ring-[#E30613]/20'
                  : 'border-gray-200 focus:border-[#E30613] focus:ring-[#E30613]/20'
                  }`}
              />
            </div>
            {zipError && (
              <div className="mt-2 text-xs font-medium text-[#E30613] flex items-center gap-1">
                <span>⚠</span>
                <span>{zipError}</span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#1866B9] transition-colors z-10 pointer-events-none">
                <User size={18} className="sm:w-5 sm:h-5" />
              </div>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-gray-50/80 border border-gray-200 rounded-xl py-3 sm:py-4 pl-10 sm:pl-12 pr-4 text-sm sm:text-base text-[#1D1D1B] font-bold placeholder:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1866B9]/20 focus:border-[#1866B9] focus:bg-white transition-all shadow-sm"
              />
            </div>
            <div className="relative group">
              <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#FDC506] transition-colors z-10 pointer-events-none">
                <Phone size={18} className="sm:w-5 sm:h-5" />
              </div>
              <input
                type="tel"
                placeholder="(XXX) XXX-XXXX"
                required
                value={phoneNumber}
                onChange={handlePhoneChange}
                maxLength={14}
                className="w-full bg-gray-50/80 border border-gray-200 rounded-xl py-3 sm:py-4 pl-10 sm:pl-12 pr-4 text-sm sm:text-base text-[#1D1D1B] font-bold placeholder:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FDC506]/20 focus:border-[#FDC506] focus:bg-white transition-all shadow-sm"
              />
            </div>
            <div className="relative group">
              <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#1D1D1B] transition-colors z-10 pointer-events-none">
                <Mail size={18} className="sm:w-5 sm:h-5" />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50/80 border border-gray-200 rounded-xl py-3 sm:py-4 pl-10 sm:pl-12 pr-4 text-sm sm:text-base text-[#1D1D1B] font-bold placeholder:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1D1D1B]/20 focus:border-[#1D1D1B] focus:bg-white transition-all shadow-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1D1D1B] text-white font-[900] py-3 sm:py-4 rounded-xl shadow-xl shadow-black/10 hover:bg-[#E30613] hover:shadow-red-600/20 transition-all duration-300 flex items-center justify-center gap-2 group transform hover:-translate-y-1 mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1D1D1B] disabled:hover:translate-y-0 text-sm sm:text-base"
            disabled={!!zipError || !zipCode.trim() || !fullName.trim() || getPhoneDigits(phoneNumber).length < 10}
          >
            <span>Get Schedule & Price</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform sm:w-[18px] sm:h-[18px]" />
          </button>
        </form>

        {/* TRUST BADGES */}
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] text-gray-400 font-medium uppercase tracking-wide">
            <ShieldCheck size={10} className="text-[#00B67A] sm:w-3 sm:h-3" />
            <span>SSL Secure</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 px-2 py-1 bg-[#FDC506]/10 rounded border border-[#FDC506]/30">
            <BadgeCheck size={10} className="text-[#FDC506] fill-[#FDC506]/20 sm:w-3 sm:h-3" />
            <span className="text-[8px] sm:text-[9px] font-black text-[#1D1D1B] uppercase tracking-tight">No Fix, No Fee Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};
