import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { PigeonAnimation } from '@/components/animations/PigeonAnimation';
import { weddingData } from '@/data/weddingData';

export const HeroSection: React.FC = () => {
  const { couple, assets } = weddingData;
  const namesRef = useRef<HTMLDivElement>(null);
  const namesInView = useInView(namesRef, { once: true, amount: 0.35 });
  const entrance = namesInView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0';

  return (
    <section className="relative min-h-screen w-full overflow-hidden select-none">
      {/* Flying Pigeons */}
      <PigeonAnimation src={assets.pigeon} />

      {/* Hero Illustration Background with Ken Burns Zoom & Atmospheric Overlays */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={assets.heroIllustration}
          alt={`${couple.bride.name} and ${couple.groom.name} wedding illustration`}
          className="absolute inset-0 w-full h-full object-cover animate-hero-video-zoom origin-center"
          width={1920}
          height={1080}
        />
        {/* Sunlight shimmer overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-pink-500/15 via-transparent to-amber-200/25 mix-blend-overlay animate-hero-sunlight pointer-events-none"
          aria-hidden="true"
        />
        {/* Water ripple animated gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pink-950/40 via-pink-700/15 to-transparent mix-blend-soft-light animate-hero-water-ripple pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle readable contrast veil at top */}
        <div
          className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-white/60 via-white/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-8 pb-[calc(2rem+44vh)] text-center space-y-2 sm:space-y-3">
        {/* Ganesh Invocation */}
        <div className="animate-fade-up">
          <p className="font-serif-display italic text-xs sm:text-sm md:text-base tracking-[0.25em] text-amber-900 font-semibold [text-shadow:_0_1px_8px_rgba(255,255,255,0.95)]">
            {couple.elderBlessing}
          </p>
        </div>

        {/* Auspicious Announcement */}
        <div className="max-w-md mx-auto py-1 px-3 rounded-2xl bg-white/40 backdrop-blur-[2px] animate-fade-up delay-200">
          <p className="font-serif-display text-xs sm:text-base text-charcoal-deep font-medium leading-relaxed [text-shadow:_0_1px_6px_rgba(255,255,255,0.95)]">
            By the grace of god and the blessings of our elders, <br className="hidden sm:inline" />
            solicit your gracious presence on the auspicious occasion of <br className="hidden sm:inline" />
            the wedding celebration of
          </p>
        </div>

        <div ref={namesRef} className="w-full max-w-5xl">
          <h1 className={`grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 pt-1 font-script leading-tight text-rose-deep drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)] sm:gap-x-6 ${entrance}`}>
            <span className="whitespace-nowrap text-[clamp(1.375rem,6.2vw,5rem)]">{couple.bride.name}</span>
            <span className="text-xl italic text-amber-800 sm:text-3xl">with</span>
            <span className="whitespace-nowrap text-[clamp(1.375rem,6.2vw,5rem)]">{couple.groom.name}</span>
          </h1>
          <div className={`mt-1 grid grid-cols-2 gap-x-8 pb-4 font-serif-display text-xs font-medium text-slate-800 [text-shadow:_0_1px_8px_rgba(255,255,255,0.9)] sm:gap-x-20 sm:text-base ${entrance} [animation-delay:220ms]`}>
            <p>({couple.bride.parents})</p>
            <p>({couple.groom.parents})</p>
          </div>
        </div>
      </div>
    </section>
  );
};
