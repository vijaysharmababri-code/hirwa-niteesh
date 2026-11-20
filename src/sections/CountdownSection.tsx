import React, { useState } from 'react';
import { ScratchCard } from '@/components/interactive/ScratchCard';
import { useCountdown } from '@/hooks/useCountdown';
import { weddingData } from '@/data/weddingData';

interface CountdownSectionProps {
  onRevealed?: () => void;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ onRevealed }) => {
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const countdown = useCountdown(weddingData.couple.targetDate);

  const handleRevealed = () => {
    setIsRevealed(true);
    onRevealed?.();
  };

  const timerUnits = [
    { value: countdown.days, label: 'Days' },
    { value: countdown.hours, label: 'Hours' },
    { value: countdown.minutes, label: 'Minutes' },
    { value: countdown.seconds, label: 'Seconds' },
  ];

  return (
    <section className="relative py-14 px-4 sm:px-6 bg-gradient-to-b from-[#FFFDF9]/90 via-[#FFF8EF]/80 to-[#FFFDF9]/90 backdrop-blur-sm select-none overflow-hidden">
      {/* ─── Scattered Floating Petals & Floral Accents (Matches Image) ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top left yellow flower */}
        <span className="absolute top-6 left-[12%] text-lg sm:text-xl transform -rotate-12 opacity-85 animate-float-petal">
          🌼
        </span>
        {/* Top right red rose petals */}
        <span className="absolute top-4 right-[10%] text-xl sm:text-2xl transform rotate-45 opacity-90 animate-float-petal" style={{ animationDelay: '1.2s' }}>
          🌹
        </span>
        <span className="absolute top-8 right-[24%] text-base transform -rotate-12 opacity-80 animate-float-petal" style={{ animationDelay: '2.5s' }}>
          🍃
        </span>
        {/* Mid left floating accents */}
        <span className="absolute top-36 left-[6%] text-xl transform rotate-12 opacity-80 animate-float-petal" style={{ animationDelay: '3.1s' }}>
          🌹
        </span>
        <span className="absolute top-52 left-[18%] text-base opacity-75 animate-float-petal" style={{ animationDelay: '0.8s' }}>
          🌼
        </span>
        {/* Mid right floating accents */}
        <span className="absolute top-44 right-[8%] text-lg opacity-80 animate-float-petal" style={{ animationDelay: '4.2s' }}>
          🌸
        </span>
        <span className="absolute top-60 right-[15%] text-xl opacity-85 animate-float-petal" style={{ animationDelay: '1.8s' }}>
          🌹
        </span>
        {/* Bottom petals */}
        <span className="absolute bottom-10 left-[14%] text-base opacity-75 animate-float-petal" style={{ animationDelay: '2.9s' }}>
          🍃
        </span>
        <span className="absolute bottom-6 right-[12%] text-xl opacity-90 animate-float-petal" style={{ animationDelay: '3.7s' }}>
          🌹
        </span>
      </div>

      <div className="relative max-w-2xl mx-auto text-center z-10">
        {/* ─── "A SPECIAL REVEAL" Heading (Matches Reference Image) ─── */}
        <div className="relative inline-block mb-8 sm:mb-10">
          {/* Subtle flower decorations framing the header */}
          <span className="absolute -top-3.5 left-2 sm:left-4 text-sm sm:text-base transform -rotate-6 animate-pulse">
            🌼
          </span>
          <span className="absolute -top-4 right-1 sm:right-3 text-sm sm:text-base transform rotate-12">
            🌼
          </span>
          <span className="absolute -top-1 -right-5 sm:-right-7 text-xs sm:text-sm transform rotate-45 opacity-90">
            🌹
          </span>

          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-[2.6rem] font-medium tracking-[0.22em] sm:tracking-[0.28em] text-[#831843] uppercase drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            A Special Reveal
          </h2>

          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#C58B2E] to-transparent" />
            <span className="text-[#C58B2E] text-xs">✦ ✦ ✦</span>
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#C58B2E] to-transparent" />
          </div>
        </div>

        {/* ─── Pink Glitz Heart Scratch Card ─── */}
        <div className="mb-6 flex justify-center">
          <ScratchCard
            revealed={isRevealed}
            onRevealed={handleRevealed}
            dateText={weddingData.couple.saveTheDateText}
            coupleNames={`${weddingData.couple.bride.name} & ${weddingData.couple.groom.name}`}
          />
        </div>

        {/* ─── Live Countdown Timer (Appears smoothly once scratched) ─── */}
        <div
          className={`transition-all duration-1000 ease-out transform ${
            isRevealed
              ? 'opacity-100 translate-y-0 mt-8 max-h-[500px]'
              : 'opacity-0 translate-y-6 pointer-events-none max-h-0 overflow-hidden'
          }`}
          aria-hidden={!isRevealed}
        >
          <div className="mb-5 flex flex-col items-center">
            <p className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.32em] text-[#9D174D] font-bold">
              Countdown to the Big Day
            </p>
            <p className="font-serif-display italic text-[#C58B2E] text-sm mt-0.5">
              Every second brings us closer to forever
            </p>
          </div>

          {/* 4 Countdown Boxes with Gold & Pink Styling */}
          <div className="flex justify-center gap-3 sm:gap-6 px-2">
            {timerUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center min-w-[66px] sm:min-w-[96px] group"
              >
                <div className="w-full aspect-square rounded-2xl bg-white/95 border-2 border-[#E6C665] shadow-[0_8px_24px_rgba(197,139,46,0.22)] flex items-center justify-center backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#C58B2E] group-hover:shadow-[0_12px_28px_rgba(231,111,121,0.3)]">
                  <span className="font-cinzel text-2xl sm:text-4xl md:text-5xl text-[#C44A54] font-bold tabular-nums drop-shadow-sm">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                </div>
                <span className="mt-2.5 text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#831843] font-semibold">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#25323B]/70 font-cinzel tracking-widest uppercase">
            ✦ Join Us At {weddingData.venue.name} ✦
          </p>
        </div>
      </div>
    </section>
  );
};
