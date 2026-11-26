import React from 'react';
import { weddingData } from '@/data/weddingData';

export const FooterSection: React.FC = () => {
  const { couple, assets } = weddingData;

  return (
    <footer
      className="relative bg-cover bg-center py-16 px-6 text-center text-white overflow-hidden shadow-2xl select-none"
      style={{ backgroundImage: `url(${assets.beachBgFooter})` }}
    >
      {/* Deep Teal / Charcoal Gradient Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-pink-950/85 via-black/50 to-pink-950/70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg mx-auto">
        <p className="font-cinzel text-xs tracking-[0.4em] text-amber-200 [text-shadow:_0_2px_8px_rgba(0,0,0,0.9)] uppercase">
          WITH LOVE
        </p>

        <h3 className="flex items-center justify-center gap-2.5 sm:gap-4 font-script text-5xl sm:text-6xl text-white mt-2 [text-shadow:_0_3px_12px_rgba(0,0,0,0.95)]">
          <span>{couple.bride.name}</span>
          <img
            src="/assets/decorations/nh-logo.png"
            alt="NH Monogram"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] shrink-0"
          />
          <span>{couple.groom.name}</span>
        </h3>

        <div className="my-4 flex items-center justify-center">
          <span className="h-px w-24 bg-amber-300/80 shadow-md" />
        </div>

        <p className="font-serif-display text-lg italic text-amber-100 [text-shadow:_0_2px_8px_rgba(0,0,0,0.9)]">
          {couple.saveTheDateText}
        </p>

        <p className="mt-2 font-cinzel text-xs sm:text-sm tracking-widest text-amber-200/95 font-semibold [text-shadow:_0_2px_6px_rgba(0,0,0,0.9)]">
          {couple.hashtag}
        </p>
      </div>

      <p className="absolute bottom-4 inset-x-0 z-10 text-center text-[11px] sm:text-xs text-white/85 font-serif-display tracking-wide [text-shadow:_0_1px_4px_rgba(0,0,0,0.9)]">
        Crafted by{' '}
        <a
          href="https://www.instagram.com/pureloveproduction"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-200 hover:text-white underline underline-offset-4 transition-colors font-semibold"
        >
          PureLoveProduction
        </a>
      </p>
    </footer>
  );
};
