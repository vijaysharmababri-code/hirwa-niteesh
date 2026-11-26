import React from 'react';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const VenueSection: React.FC = () => {
  const { venue } = weddingData;

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 select-none overflow-hidden min-h-[540px] sm:min-h-[640px] flex items-center justify-center">
      {/* Custom Canada-to-India Scenic Artwork Background */}
      <img
        src="/assets/backgrounds/venue-canada-india.jpg"
        alt="From Canada to Royal India Wedding Venue Backdrop"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Soft readability veil so text stays crisp while artwork shines */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/25 to-white/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Animated Airplane flying across the sky from Canada (left) to India (right) */}
      <div
        className="absolute inset-0 pointer-events-none flex items-start justify-center pt-10 sm:pt-14"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 800 220"
          className="w-full max-w-4xl h-auto overflow-visible opacity-85"
          fill="none"
        >
          <defs>
            <linearGradient id="flight-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#9D174D" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.5" />
            </linearGradient>
            <path id="canada-to-india-path" d="M 110 150 Q 400 15 690 140" />
          </defs>

          <use
            href="#canada-to-india-path"
            stroke="url(#flight-arc-grad)"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          <g>
            <animateMotion dur="6.5s" repeatCount="indefinite" rotate="auto">
              <mpath href="#canada-to-india-path" />
            </animateMotion>
            <circle r="14" fill="#FFFDF9" fillOpacity="0.45" />
            <path
              d="M 13 0 L -4 -4 L -9 -13 L -13 -13 L -8 -3 L -14 -2 L -17 -5.5 L -20 -5.5 L -18 0 L -20 5.5 L -17 5.5 L -14 2 L -8 3 L -13 13 L -9 13 L -4 4 Z"
              fill="#9D174D"
              stroke="#FFFDF9"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Section Tag */}
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-3 [text-shadow:_0_1px_6px_rgba(255,255,255,0.95)]">
          {venue.tag}
        </p>

        {/* Section Heading */}
        <h2 className="whitespace-nowrap font-script text-[clamp(1.5rem,7.5vw,3.75rem)] text-pink-950 pt-1 leading-snug drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)]">
          {venue.heading}
        </h2>

        <Divider withFlower />

        {/* Venue Card - Transparent Glass Look */}
        <div className="bg-white/25 backdrop-blur-sm border border-white/60 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] max-w-xl mx-auto mt-6">
          <h3 className="font-serif-display text-2xl sm:text-3xl text-slate-900 font-bold [text-shadow:_0_1px_12px_rgba(255,255,255,0.95)]">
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
