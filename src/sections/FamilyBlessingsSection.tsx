import React from 'react';
import { motion } from 'framer-motion';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const FamilyBlessingsSection: React.FC = () => {
  const { family, couple } = weddingData;

  return (
    <section className="relative py-14 px-4 sm:px-6 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-sm select-none overflow-hidden">
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Top Tagline */}
        <p className="font-serif-display italic text-base sm:text-xl text-amber-800 font-medium mb-2">
          Two Families, One Promise
        </p>

        {/* Introducing Tag */}
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-1">
          INTRODUCING
        </p>

        {/* Section Heading */}
        <h2 className="whitespace-nowrap font-script text-[clamp(2rem,6.5vw,4.25rem)] text-pink-950 pt-1 leading-normal overflow-visible filter drop-shadow-sm">
          The Families
        </h2>

        <Divider withFlower />

        {/* 3-Column Families & NH Monogram Card */}
        <div className="mt-6 bg-white/90 backdrop-blur-md border border-amber-200/80 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 shadow-card max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-8">
            {/* Bride & Parents (Left) - animates Left to Right */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-1"
            >
              <h3 className="font-script text-3xl sm:text-4xl text-rose-deep leading-tight">
                {couple.bride.name}
              </h3>
              <p className="font-cinzel text-[11px] sm:text-xs text-amber-700 font-bold tracking-widest uppercase">
                D/O
              </p>
              <p className="font-serif-display text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                Mrs. Sonal R Kaushik &amp;
                <br />
                Dr. Ramchandra H Kaushik
              </p>
            </motion.div>

            {/* Center NH Logo Monogram & Vertical Line */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center my-2 md:my-0"
            >
              <img
                src="/assets/decorations/nh-logo.png"
                alt="NH Monogram"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-sm"
              />
              <div className="hidden md:block w-px h-8 bg-gradient-to-b from-amber-400/80 to-transparent mt-2" aria-hidden="true" />
            </motion.div>

            {/* Groom & Parents (Right) - animates Right to Left */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-1"
            >
              <h3 className="font-script text-3xl sm:text-4xl text-rose-deep leading-tight">
                {couple.groom.name}
              </h3>
              <p className="font-cinzel text-[11px] sm:text-xs text-amber-700 font-bold tracking-widest uppercase">
                S/O
              </p>
              <p className="font-serif-display text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                Dr. Chanda &amp;
                <br />
                Mr. Hamendra Kr. Jain
              </p>
            </motion.div>
          </div>

          {/* Mobile Vertical Line */}
          <div className="md:hidden w-px h-8 bg-gradient-to-b from-amber-400/80 to-transparent mx-auto my-3" aria-hidden="true" />

          {/* Bottom Poetic Lines */}
          <div className="mt-2 md:mt-4 space-y-1 font-serif-display italic text-base sm:text-lg text-charcoal-deep font-medium">
            <p>Raised With Love</p>
            <p>United By Destiny</p>
            <p className="font-script not-italic text-2xl sm:text-3xl text-rose-deep pt-1">
              Together Forever
            </p>
          </div>

          {/* Compliments Footer */}
          <div className="mt-7 pt-5 border-t border-amber-200/60">
            <p className="font-cinzel text-[11px] sm:text-xs text-warm-amber font-bold tracking-widest uppercase mb-1.5">
              {family.complimentsTitle}
            </p>
            <p className="font-serif-display text-base sm:text-lg text-ocean-dark font-medium">
              {family.compliments}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
