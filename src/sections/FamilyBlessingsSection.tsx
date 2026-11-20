import React from 'react';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const FamilyBlessingsSection: React.FC = () => {
  const { family } = weddingData;

  return (
    <section className="relative py-14 px-6 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-sm select-none">
      <div className="relative max-w-3xl mx-auto text-center">
        {/* Section Tag */}
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-2">
          {family.title}
        </p>

        {/* Section Heading */}
        <h2 className="whitespace-nowrap font-script text-[clamp(1.25rem,6.8vw,4.5rem)] text-pink-950 pt-1 leading-normal overflow-visible filter drop-shadow-sm">
          {family.heading}
        </h2>

        <Divider withFlower />

        {/* Subtitle */}
        <p className="font-serif-display italic text-lg sm:text-xl text-charcoal-deep font-medium max-w-xl mx-auto mb-8">
          "{family.subtitle}"
        </p>

        {/* Compliments Card */}
        <div className="bg-white/95 backdrop-blur-md border border-amber-200/80 rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-10 shadow-card max-w-2xl mx-auto">
          {/* Compliments */}
          <div>
            <p className="font-cinzel text-xs sm:text-sm text-warm-amber font-bold tracking-widest uppercase mb-3">
              {family.complimentsTitle}
            </p>
            <p className="font-serif-display text-lg sm:text-xl text-ocean-dark font-medium">
              {family.compliments}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
