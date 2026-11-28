import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start px-6 pt-4 sm:pt-6 pb-[calc(2rem+48vh)] text-center space-y-1.5 sm:space-y-2">
        {/* Ganesh Invocation */}
        <div className="animate-fade-up flex flex-col items-center">
          <img
            src="/assets/ganesh-logo.png"
            alt="Lord Ganesha"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain mb-1.5 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]"
          />
          <p className="font-serif-display italic text-xs sm:text-sm md:text-base tracking-[0.25em] text-amber-900 font-semibold [text-shadow:_0_1px_8px_rgba(255,255,255,0.95)]">
            {couple.elderBlessing}
          </p>
        </div>

        {/* Two Families Header */}
        <div className="max-w-md mx-auto py-1 px-3 animate-fade-up delay-200 space-y-0.5">
          <p className="font-serif-display italic text-xs sm:text-base text-amber-900 font-medium [text-shadow:_0_1px_6px_rgba(255,255,255,0.95)]">
            Two Families, One Promise
          </p>
          <p className="font-cinzel text-[10px] sm:text-xs text-ocean-teal font-bold tracking-[0.3em] uppercase [text-shadow:_0_1px_6px_rgba(255,255,255,0.95)]">
            INTRODUCING
          </p>
          <p className="font-script text-2xl sm:text-3xl text-pink-950 [text-shadow:_0_1px_8px_rgba(255,255,255,0.95)]">
            The Families
          </p>
        </div>

        <div ref={namesRef} className="w-full max-w-5xl">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-2 sm:gap-x-6 pt-1">
            {/* Left Side: Bride (Hirwa) & Parents - animates Left to Right */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={namesInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-1"
            >
              <h1 className="whitespace-nowrap font-script leading-tight text-rose-deep drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)] text-[clamp(1.5rem,6vw,4.5rem)]">
                {couple.bride.name}
              </h1>
              <p className="font-serif-display text-[10px] sm:text-sm font-medium text-slate-800 [text-shadow:_0_1px_8px_rgba(255,255,255,0.9)] leading-snug">
                (D/O Mrs. Sonal R Kaushik &amp;
                <br />
                <span className="whitespace-nowrap">Dr. Ramchandra H Kaushik)</span>
              </p>
            </motion.div>

            {/* Center: NH Logo instead of "with" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={namesInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="flex flex-col items-center pt-0 sm:pt-2"
            >
              <img
                src="/assets/decorations/nh-logo.png"
                alt="NH Monogram"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)]"
              />
              <div className="w-px h-5 sm:h-7 bg-gradient-to-b from-amber-600/70 to-transparent mt-1" aria-hidden="true" />
            </motion.div>

            {/* Right Side: Groom (Niteesh) & Parents - animates Right to Left */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={namesInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-1"
            >
              <h1 className="whitespace-nowrap font-script leading-tight text-rose-deep drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)] text-[clamp(1.5rem,6vw,4.5rem)]">
                {couple.groom.name}
              </h1>
              <p className="font-serif-display text-[10px] sm:text-sm font-medium text-slate-800 [text-shadow:_0_1px_8px_rgba(255,255,255,0.9)] leading-snug">
                (S/O Dr. Chanda Jain &amp;
                <br />
                <span className="whitespace-nowrap">Mr. Hamendra Kr. Jain)</span>
              </p>
            </motion.div>
          </div>

          {/* Bottom Poetic Lines */}
          <div className={`mt-0.5 pb-2 space-y-0.5 font-serif-display italic text-xs sm:text-base text-charcoal-deep font-medium [text-shadow:_0_1px_8px_rgba(255,255,255,0.95)] ${entrance} [animation-delay:220ms]`}>
            <p>Raised With Love</p>
            <p>United By Destiny</p>
            <p className="font-script not-italic text-xl sm:text-2xl text-rose-deep pt-0.5">
              Together Forever
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
