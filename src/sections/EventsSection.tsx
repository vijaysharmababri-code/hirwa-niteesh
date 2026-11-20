import React from 'react';
import { EventCard } from './EventCard';
import { Divider } from '@/components/common/Divider';
import { weddingData } from '@/data/weddingData';

export const EventsSection: React.FC = () => {
  return (
    <section className="relative py-12 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-white/75 via-white/45 to-white/75 backdrop-blur-sm">
      {/* Section Header */}
      <div className="relative max-w-4xl mx-auto text-center mb-8">
        <p className="font-cinzel text-xs sm:text-sm text-ocean-teal font-bold tracking-[0.35em] uppercase mb-2">
          CELEBRATION TIMELINE
        </p>
        <h2 className="font-script text-5xl sm:text-6xl text-pink-950 filter drop-shadow-sm">
          Events Schedule
        </h2>
        <Divider withFlower />
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 max-w-7xl mx-auto">
        {weddingData.events.map((event, idx) => (
          <div
            key={event.id}
            className={idx === weddingData.events.length - 1 && weddingData.events.length % 2 !== 0 ? 'lg:col-span-2 lg:max-w-3xl lg:mx-auto w-full' : 'w-full'}
          >
            <EventCard {...event} />
          </div>
        ))}
      </div>
    </section>
  );
};
