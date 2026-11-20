import React from 'react';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const VenueSection: React.FC = () => {
  const { venue } = weddingData;

  return (
    <section className="relative py-14 px-6 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-sm select-none">
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Section Tag */}
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-3">
          {venue.tag}
        </p>

        {/* Section Heading */}
        <h2 className="whitespace-nowrap font-script text-[clamp(1.5rem,7.5vw,3.75rem)] text-pink-950 pt-1 leading-snug filter drop-shadow-sm">
          {venue.heading}
        </h2>

        <Divider withFlower />

        {/* Venue Card */}
        <div className="bg-white/95 backdrop-blur-md border border-amber-200/80 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 shadow-card max-w-3xl mx-auto mt-6">
          <h3 className="font-serif-display text-2xl sm:text-3xl text-slate-900 font-bold">
            {venue.name}
          </h3>
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-pink-900 px-6 py-2 font-serif-display font-semibold text-white transition-colors hover:bg-pink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-900"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};
