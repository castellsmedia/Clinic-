
import React from 'react';
import { ArrowRight, Shield, Check, Star } from 'lucide-react';
import { DispatcherStatus } from './DispatcherStatus';
import { TechnicianRadar } from './TechnicianRadar';
import { RippleButton } from './ui/RippleButton';
import { useHero } from '../src/hooks/useHero';
import ReactMarkdown from 'react-markdown';
// @ts-ignore - remark-breaks не имеет типов
import remarkBreaks from 'remark-breaks';

export const HeroText: React.FC = () => {
  const { hero } = useHero();

  const handleScheduleClick = () => {
    window.location.href = 'tel:8187310445';
  };

  return (
    <div className="z-20 relative">

      {/* Technical Data Ticker */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-6 sm:mb-8 opacity-60 animate-fade-in-up">
        <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-mono text-[#1D1D1B] border border-gray-300 rounded px-2 py-1">
          <div className="w-1.5 h-1.5 bg-[#E30613] rounded-full animate-pulse"></div>
          <span>SYSTEM: ONLINE</span>
        </div>
        <div className="text-[9px] sm:text-[10px] font-mono text-gray-500 tracking-widest uppercase">
          Loc: Los Angeles, CA // Lat: 34.05 // Lon: -118.24
        </div>
      </div>

      {/* Greeting Robot - Application Robot */}
      <div className="absolute top-0 -right-10 md:-right-24 w-48 md:w-[30rem] pointer-events-none z-[-1] animate-fade-in-up hidden md:block animate-sway" style={{ animationDelay: '0.5s' }}>
        <img src="/robots/application-robot.png" alt="Greeting Robot" className="w-full h-auto object-contain drop-shadow-2xl" />
      </div>

      <style>{`
          @keyframes fade-in-up-dramatic {
            0% { opacity: 0; transform: translateY(50px) scale(0.95); filter: blur(10px); }
            100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
          }
          @keyframes grow-width {
            0% { width: 0%; }
            100% { width: 100%; }
          }
          .animate-fade-in-up-dramatic {
            animation: fade-in-up-dramatic 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          .animate-grow-width {
            animation: grow-width 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes sway {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
          }
          .animate-sway {
            animation: sway 6s ease-in-out infinite;
            transform-origin: top center;
          }
      `}</style>

      {/* Main Headline - Flex Column for Symmetrical Spacing */}
      <h1 className="text-4xl sm:text-5xl md:text-[5.5rem] lg:text-[7rem] font-[900] tracking-[-0.04em] text-[#1D1D1B] mb-6 sm:mb-8 animate-fade-in-up-dramatic flex flex-col gap-0 md:gap-2" style={{ animationDelay: '0.2s' }}>
        <div className="leading-none">
          {hero.titleLine1.split(' ').map((word, idx, arr) => {
            // Если слово "CLINIC", делаем его синим
            if (word.toUpperCase() === 'CLINIC') {
              return <span key={idx}><span className="text-[#1866B9]">{word}</span>{idx < arr.length - 1 ? ' ' : ''}</span>;
            }
            return <span key={idx}>{word}{idx < arr.length - 1 ? ' ' : ''}</span>;
          })}
        </div>
        <div className="leading-none">{hero.titleLine2}</div>
        <div className="leading-none flex items-baseline">
          <span className="relative inline-block">
            <span className="relative z-10 text-[#1D1D1B]">{hero.titleLine3}</span>
            <div className="absolute bottom-2 left-0 h-1/3 bg-[#FDC506] -z-0 opacity-60 animate-grow-width" style={{ animationDelay: '0.8s' }}></div>
          </span>
          <span className="text-[#E30613] leading-none inline-block animate-pulse-slow">.</span>
        </div>
      </h1>

      {/* Subheadline with vertical divider layout */}
      <div className="flex flex-col md:flex-row gap-4 sm:gap-6 md:items-center mb-6 sm:mb-10 animate-fade-in-up-dramatic" style={{ animationDelay: '0.4s' }}>
        <div className="w-12 h-1 bg-[#E30613] md:w-1 md:h-16"></div>
        <div className="text-base sm:text-lg md:text-xl max-w-lg font-medium leading-relaxed">
          <ReactMarkdown
            remarkPlugins={[remarkBreaks]}
            components={{
              p: ({ children }) => <p className="text-gray-600 mb-2 last:mb-0">{children}</p>,
              strong: ({ children }) => <strong className="text-[#1D1D1B] font-bold">{children}</strong>,
              em: ({ children }) => <em className="text-gray-600 italic">{children}</em>,
              br: () => <br className="mb-2" />,
            }}
          >
            {(() => {
              // Сначала нормализуем переносы и разбиваем на строки
              let processed = hero.subtitle
                .replace(/\r\n/g, '\n') // Нормализуем Windows переносы
                .replace(/\r/g, '\n') // Нормализуем старые Mac переносы
                .trim(); // Убираем пробелы в начале и конце

              // Разбиваем на строки и обрабатываем каждую
              const lines = processed
                .split('\n')
                .map(line => line.trim()) // Убираем пробелы
                .filter(line => line.length > 0); // Убираем пустые строки

              // Обрабатываем Markdown форматирование
              const formattedLines = lines.map(line =>
                line
                  .replace(/\*\*\s+/g, '**') // Убираем пробелы после открывающего **
                  .replace(/\s+\*\*/g, ' **') // Нормализуем пробелы перед закрывающим **
              );

              // Объединяем двойными переносами для создания параграфов
              return formattedLines.join('\n\n');
            })()}
          </ReactMarkdown>
        </div>
      </div>

      {/* LIVE DISPATCHER STATUS & RADAR WIDGETS */}
      <div className="flex flex-wrap items-end gap-0 mb-4 sm:mb-6 animate-fade-in-up-dramatic" style={{ animationDelay: '0.6s' }}>
        <DispatcherStatus />
        <TechnicianRadar />
      </div>

      {/* CTA Buttons - High Tech Style - SOLID */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mb-10 sm:mb-16 mt-4 animate-fade-in-up-dramatic" style={{ animationDelay: '0.8s' }}>

        <RippleButton
          onClick={handleScheduleClick}
          className="group bg-[#E30613] text-white px-6 sm:px-10 py-4 sm:py-6 rounded-xl text-base sm:text-xl font-[900] shadow-[0_10px_40px_-10px_rgba(227,6,19,0.6)] hover:shadow-[0_20px_60px_-10px_rgba(227,6,19,0.8)] hover:bg-[#FF1F2D] hover:scale-105 transition-all duration-300 overflow-hidden ring-4 ring-[#E30613]/20"
          rippleColor="#ffffff"
        >
          <span className="flex items-center justify-center gap-2 sm:gap-3 tracking-wide">
            SCHEDULE EXAM <ArrowRight size={20} strokeWidth={3} className="group-hover:translate-x-2 transition-transform sm:w-6 sm:h-6" />
          </span>
        </RippleButton>

        <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-white/40 backdrop-blur-lg rounded-xl border border-white/60 shadow-sm hover:bg-white/60 transition-colors cursor-default">
          <div className="relative">
            <div className="absolute inset-0 bg-[#1866B9] blur-md opacity-30 rounded-full"></div>
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center border border-gray-100 text-[#1866B9]">
              <Shield size={14} strokeWidth={2.5} className="sm:w-[18px] sm:h-[18px]" />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 sm:mb-1">Warranty</span>
            <span className="text-xs sm:text-sm font-black text-[#1D1D1B]">90 Days Included</span>
          </div>
        </div>
      </div>

      {/* Floating Stats */}
      <div className="inline-flex flex-wrap gap-2 sm:gap-4 md:gap-8 p-1 animate-fade-in-up-dramatic" style={{ animationDelay: '1s' }}>
        {[
          { icon: <Star size={12} className="fill-[#FDC506] text-[#FDC506] sm:w-[14px] sm:h-[14px]" />, text: "5.0 Rating" },
          { icon: <Check size={12} className="text-[#1866B9] sm:w-[14px] sm:h-[14px]" />, text: "Licensed & Bonded" },
          { icon: <div className="w-2 h-2 bg-[#E30613] rounded-full animate-pulse"></div>, text: "Techs Nearby" }
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-1.5 sm:gap-2 bg-white/50 backdrop-blur px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/50 text-[10px] sm:text-xs font-bold text-[#1D1D1B]">
            {stat.icon}
            <span>{stat.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
