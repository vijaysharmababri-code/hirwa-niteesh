import React from 'react';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const VenueSection: React.FC = () => {
  const { venue } = weddingData;

  return (
    <section className="relative py-14 px-4 sm:px-6 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-sm select-none overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Section Tag */}
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-3">
          {venue.tag}
        </p>

        {/* Section Heading */}
        <h2 className="whitespace-nowrap font-script text-[clamp(1.5rem,7.5vw,3.75rem)] text-pink-950 pt-1 leading-snug filter drop-shadow-sm">
          {venue.heading}
        </h2>

        <Divider withFlower />

        {/* Canada to India Animated Flight Path (Always Visible Above Card) */}
        <div className="max-w-lg sm:max-w-xl mx-auto mt-3 mb-2 pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 560 125"
            className="w-full h-auto overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="flight-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#087E8B" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#D97706" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#9D174D" stopOpacity="0.75" />
              </linearGradient>
              <path
                id="canada-to-india-path"
                d="M 65 78 Q 280 5 495 78"
              />
            </defs>

            {/* Curved Dashed Flight Arc */}
            <use
              href="#canada-to-india-path"
              stroke="url(#flight-arc-grad)"
              strokeWidth="2.2"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />

            {/* Origin: Canada Flag */}
            <g transform="translate(65, 78)">
              <circle r="20" fill="#D80621" fillOpacity="0.12">
                <animate attributeName="r" values="16;26;16" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.35;0.05;0.35" dur="3s" repeatCount="indefinite" />
              </circle>
              <g transform="translate(-20, -13)">
                <clipPath id="canada-flag-clip">
                  <rect width="40" height="26" rx="4" />
                </clipPath>
                <g clipPath="url(#canada-flag-clip)">
                  <rect width="40" height="26" fill="#FFFFFF" />
                  <rect x="0" y="0" width="10" height="26" fill="#D80621" />
                  <rect x="30" y="0" width="10" height="26" fill="#D80621" />
                  <path
                    d="M20 5.5 L21.5 9.8 L24.5 8.8 L23 12 L26 12.8 L24.5 14.8 L25.6 16.2 L21.2 16.6 L21.5 20.5 L18.5 20.5 L18.8 16.6 L14.4 16.2 L15.5 14.8 L14 12.8 L17 12 L15.5 8.8 L18.5 9.8 Z"
                    fill="#D80621"
                  />
                </g>
                <rect width="40" height="26" rx="4" stroke="#E2E8F0" strokeWidth="1" fill="none" />
              </g>
              <text
                x="0"
                y="28"
                textAnchor="middle"
                className="font-cinzel text-[11px] font-bold tracking-[0.2em] fill-[#087E8B]"
              >
                CANADA
              </text>
            </g>

            {/* Destination: India Flag */}
            <g transform="translate(495, 78)">
              <circle r="20" fill="#138808" fillOpacity="0.12">
                <animate attributeName="r" values="16;26;16" dur="3s" begin="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.35;0.05;0.35" dur="3s" begin="1.5s" repeatCount="indefinite" />
              </circle>
              <g transform="translate(-20, -13)">
                <clipPath id="india-flag-clip">
                  <rect width="40" height="26" rx="4" />
                </clipPath>
                <g clipPath="url(#india-flag-clip)">
                  <rect x="0" y="0" width="40" height="8.67" fill="#FF9933" />
                  <rect x="0" y="8.67" width="40" height="8.67" fill="#FFFFFF" />
                  <rect x="0" y="17.34" width="40" height="8.67" fill="#138808" />
                  <circle cx="20" cy="13" r="3.4" stroke="#000080" strokeWidth="1" fill="none" />
                  <circle cx="20" cy="13" r="0.9" fill="#000080" />
                </g>
                <rect width="40" height="26" rx="4" stroke="#E2E8F0" strokeWidth="1" fill="none" />
              </g>
              <text
                x="0"
                y="28"
                textAnchor="middle"
                className="font-cinzel text-[11px] font-bold tracking-[0.2em] fill-[#9D174D]"
              >
                INDIA
              </text>
            </g>

            {/* Animated Airplane following the curved path */}
            <g>
              <animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto">
                <mpath href="#canada-to-india-path" />
              </animateMotion>
              <circle r="15" fill="#F59E0B" fillOpacity="0.2" />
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

        {/* Venue Card */}
        <div className="bg-white/90 backdrop-blur-md border border-amber-200/80 rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 shadow-card max-w-3xl mx-auto mt-2">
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
