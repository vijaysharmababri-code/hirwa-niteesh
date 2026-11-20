import React from 'react';
import { weddingData, type EventItem } from '@/data/weddingData';

export const EventCard: React.FC<EventItem> = ({
  title,
  description,
  day,
  date,
  time,
  dressCode,
  icon,
  bg,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 my-6 sm:my-10">
      <article className="relative w-full min-h-[580px] sm:min-h-[640px] md:min-h-[700px] rounded-3xl sm:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col items-center justify-start pt-10 sm:pt-16 pb-12 px-4 sm:px-8 select-none isolate border border-amber-200/30 group">
        {/* Event Illustrated Background Art */}
        {bg && (
          <>
            <img
              src={bg}
              alt={title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              width={1920}
              height={1080}
            />
            {/* High-Contrast Gradient Scrim for WCAG AA Readability */}
            <div
              className="absolute inset-x-0 top-0 h-[75%] bg-gradient-to-b from-black/85 via-black/55 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </>
        )}

        {/* Content Block */}
        <div className="relative z-10 w-full max-w-[95%] sm:max-w-xl mx-auto text-center text-white px-2">
          {/* Event Title */}
          <h3 className="font-script text-4xl sm:text-6xl md:text-7xl text-white [text-shadow:_0_3px_12px_rgba(0,0,0,0.98),_0_1px_4px_rgba(0,0,0,0.95)] leading-tight pt-2 sm:pt-4 pb-1">
            {title}
          </h3>

          {/* Event Poetic Description */}
          {description && (
            <p className="mt-1 italic text-xs sm:text-base md:text-xl text-amber-100 font-serif-display [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
              {description}
            </p>
          )}

          {/* Decorative Divider */}
          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-amber-200/90 shadow-md" />
            <span className="text-amber-300 text-lg [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]">
              {icon || '❀'}
            </span>
            <span className="h-px w-10 sm:w-16 bg-amber-200/90 shadow-md" />
          </div>

          {/* Details Card Grid with High Readability */}
          <div className="space-y-4 w-full bg-black/40 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/15 shadow-xl">
            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 text-center divide-x divide-white/20">
              {/* Date */}
              <div className="flex-1 min-w-0 pr-2">
                <div className="font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)] uppercase">
                  DATE
                </div>
                <div className="font-serif-display text-sm sm:text-lg font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
                  {day}, {date}
                </div>
              </div>

              {/* Time */}
              <div className="flex-1 min-w-0 pl-2">
                <div className="font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)] uppercase">
                  TIME
                </div>
                <div className="font-serif-display text-sm sm:text-lg font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
                  {time}
                </div>
              </div>
            </div>

            {/* Venue Row */}
            <div className="pt-2 border-t border-white/15">
              <div className="font-cinzel text-[11px] sm:text-xs text-amber-300 font-bold tracking-widest [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)] uppercase">
                VENUE
              </div>
              <div className="font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
                {weddingData.venue.name}
              </div>
            </div>

            {/* Dress Code */}
            {dressCode && (
              <div className="pt-2 border-t border-white/15 flex items-center justify-center gap-2">
                <span className="font-cinzel text-[10px] sm:text-xs text-amber-200 tracking-wider uppercase font-medium">
                  Dress Code:
                </span>
                <span className="font-serif-display text-xs sm:text-sm italic text-amber-100 font-medium">
                  {dressCode}
                </span>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
