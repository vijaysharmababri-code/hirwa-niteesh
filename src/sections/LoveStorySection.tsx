import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Divider } from '@/components/common/Divider';

const slides = [
  { time: '6.09.38', story: 'It started with an easy conversation that neither of us wanted to end.' },
  { time: '6.10.00', story: 'Soon, a quick hello turned into long conversations and one more story before saying goodnight.' },
  { time: '6.10.10', story: 'We found ourselves saving little things to tell each other at the end of the day.' },
  { time: '6.10.20', story: 'The best plans were often the simplest ones: time together, something good to eat, and nowhere to rush.' },
  { time: '6.10.33', story: 'Somewhere between all the laughter and the quiet moments, we knew we wanted more days like these.' },
  { time: '6.11.08', story: 'One day, talking about the future stopped feeling like a daydream. We started making plans.' },
  { time: '6.12.00', story: 'Now we get to celebrate with the people we love and make a few more memories together.' },
];

const arrowClass = 'flex size-11 items-center justify-center rounded-full border border-pink-200 bg-white text-pink-900 hover:bg-pink-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-800';

export const LoveStorySection: React.FC = () => {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];
  const fileName = 'WhatsApp Image 2026-11-20 at ' + slide.time + ' PM.jpeg';

  const move = (offset: number) => {
    setActive((index) => (index + offset + slides.length) % slides.length);
  };

  return (
    <section aria-labelledby="love-story-title" className="bg-gradient-to-b from-[#fff5f8] to-[#fffdf9] px-4 py-12 text-center sm:px-6 sm:py-16">
      <h2 id="love-story-title" className="font-script text-5xl leading-snug text-pink-950 sm:text-6xl">
        Our Love Story
      </h2>
      <Divider />

      <div role="region" aria-roledescription="carousel" aria-label="Hirwa and Nitesh photo gallery" className="mx-auto mt-5 max-w-2xl">
        <figure
          className="touch-pan-y"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <div className="overflow-hidden rounded-3xl border border-pink-200/80 bg-pink-950 shadow-[0_12px_35px_rgba(131,24,67,0.16)]">
            <img
              key={slide.time}
              src={'/assets/love%20story%20section/' + encodeURIComponent(fileName)}
              alt={'Hirwa and Nitesh, photo ' + (active + 1) + ' of ' + slides.length}
              className="h-[clamp(16rem,60vw,31rem)] w-full object-contain motion-safe:animate-fade-in"
              decoding="async"
              draggable={false}
            />
          </div>
          <figcaption aria-live="polite" className="mx-auto mt-5 max-w-lg font-serif-display text-xl leading-snug text-pink-950 sm:text-2xl">
            {slide.story}
          </figcaption>
        </figure>

        <div className="mt-4 flex items-center justify-center gap-2 sm:gap-4">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={arrowClass}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="flex items-center">
            {slides.map(({ time }, index) => (
              <button
                key={time}
                type="button"
                aria-label={'Show photo ' + (index + 1)}
                aria-current={active === index ? 'true' : undefined}
                onClick={() => setActive(index)}
                className="grid size-7 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-800 sm:size-8"
              >
                <span className={'size-2 rounded-full ' + (active === index ? 'bg-pink-900' : 'bg-pink-300')} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={arrowClass}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
