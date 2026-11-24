import React from 'react';
import { motion } from 'framer-motion';
import { type EventItem } from '@/data/weddingData';

export const EventCard: React.FC<EventItem> = ({
  title,
  description,
  day,
  date,
  time,
  dressCode,
  bg,
}) => {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 my-6 sm:my-10">
      <motion.article
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease }}
        className="relative w-full min-h-[580px] sm:min-h-[640px] md:min-h-[700px] rounded-3xl sm:rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-start pt-6 sm:pt-10 pb-12 px-4 sm:px-8 select-none isolate border border-amber-200/30 group"
      >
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
            {/* Subtle Gradient for Readability */}
            <div
              className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-black/70 via-black/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </>
        )}

        {/* Content Block */}
        <div className="relative z-10 w-full max-w-[98%] sm:max-w-2xl mx-auto text-center text-white px-1 sm:px-2 mt-4 sm:mt-6">
          {/* Event Title */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="whitespace-nowrap font-script text-[clamp(2.25rem,8.8vw,3.5rem)] sm:text-6xl md:text-7xl lg:text-5xl xl:text-6xl text-white [text-shadow:_0_3px_12px_rgba(0,0,0,0.98),_0_1px_4px_rgba(0,0,0,0.95)] leading-tight pt-1 pb-1"
          >
            {title}
          </motion.h3>

          {/* Event Poetic Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2, ease }}
              className="mt-0.5 italic text-xs sm:text-base md:text-xl text-amber-100 font-serif-display [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]"
            >
              {description}
            </motion.p>
          )}

          {/* Details - Stacked Format */}
          <div className="mt-3 sm:mt-5 space-y-3 sm:space-y-3.5 w-full text-center">
            {/* Date */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
            >
              <div className="font-cinzel text-xs sm:text-sm text-amber-300 font-bold tracking-[0.2em] uppercase [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]">
                Date
              </div>
              <div className="font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
                {day}, {date}
              </div>
            </motion.div>

            {/* Time */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
            >
              <div className="font-cinzel text-xs sm:text-sm text-amber-300 font-bold tracking-[0.2em] uppercase [text-shadow:_0_2px_6px_rgba(0,0,0,0.95)]">
                Time
              </div>
              <div className="font-serif-display text-base sm:text-xl font-semibold mt-0.5 text-white [text-shadow:_0_2px_8px_rgba(0,0,0,0.95)]">
                {time}
              </div>
            </motion.div>

            {/* Dress Code */}
            {dressCode && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: 0.48, ease }}
                className="pt-1.5 flex items-center justify-center gap-2"
              >
                <span className="font-cinzel text-[10px] sm:text-xs text-amber-200 tracking-wider uppercase font-medium [text-shadow:_0_1px_4px_rgba(0,0,0,0.9)]">
                  Dress Code:
                </span>
                <span className="font-serif-display text-xs sm:text-sm italic text-amber-100 font-medium [text-shadow:_0_1px_4px_rgba(0,0,0,0.9)]">
                  {dressCode}
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};
