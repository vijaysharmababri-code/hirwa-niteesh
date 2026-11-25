import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Divider } from '@/components/common/Divider';

interface Slide {
  id: string;
  src: string;
  story: string;
  objectPosition?: string;
}

const slides: Slide[] = [
  {
    id: 'adventure',
    src: '/assets/love%20story%20section/adventure-bike.jpg',
    story: 'Every adventure is better with you by my side.',
    objectPosition: 'center 40%',
  },
  {
    id: 'stethoscope',
    src: '/assets/love%20story%20section/WhatsApp%20Image%202026-11-20%20at%206.10.10%20PM.jpeg',
    story: 'Proud moments, shared dreams, and a lifetime of support.',
    objectPosition: 'center 20%',
  },
  {
    id: 'garba',
    src: '/assets/love%20story%20section/garba-dancing.jpg',
    story: 'Dancing through life, hand in hand, heart to heart.',
    objectPosition: 'center 20%',
  },
  {
    id: 'magic-moment',
    src: '/assets/love%20story%20section/magic-moment.jpg',
    story: 'Every little moment with you feels like magic.',
    objectPosition: 'center 22%',
  },
  {
    id: 'snow-winter',
    src: '/assets/love%20story%20section/cold-days-warm-hearts.jpg',
    story: 'Cold days, warm hearts, and endless laughter.',
    objectPosition: 'center 35%',
  },
  {
    id: 'two-smiles',
    src: '/assets/love%20story%20section/two-smiles-endless-love.jpg',
    story: 'Two smiles, one heart, endless love.',
    objectPosition: 'center 25%',
  },
  {
    id: 'blossoms',
    src: '/assets/love%20story%20section/blossoms-forever.jpg',
    story: 'Among a thousand blossoms, I found my forever.',
    objectPosition: 'center 45%',
  },
  {
    id: 'new-dreams',
    src: '/assets/love%20story%20section/new-dreams-journeys.jpg',
    story: 'New dreams, new journeys, always together.',
    objectPosition: 'center 42%',
  },
  {
    id: 'sunset-heart',
    src: '/assets/love%20story%20section/sunset-heart.jpg',
    story: 'Two hearts, one sunset, a lifetime of love.',
    objectPosition: 'center 28%',
  },
];

export const LoveStorySection: React.FC = () => {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];

  const move = (offset: number) => {
    setActive((index) => (index + offset + slides.length) % slides.length);
  };

  return (
    <section
      aria-labelledby="love-story-title"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9]/95 via-[#FFF8F3]/90 to-[#FFFDF9]/95 px-4 py-12 text-center sm:px-6 sm:py-16 select-none"
    >
      {/* Decorative floating flower petals background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
        <span className="absolute top-10 left-[8%] text-lg opacity-70 animate-float-petal">🌸</span>
        <span className="absolute top-20 right-[10%] text-base opacity-60 animate-float-petal" style={{ animationDelay: '1.5s' }}>🍃</span>
        <span className="absolute bottom-12 left-[12%] text-lg opacity-70 animate-float-petal" style={{ animationDelay: '2.8s' }}>🌹</span>
        <span className="absolute bottom-16 right-[8%] text-base opacity-60 animate-float-petal" style={{ animationDelay: '3.6s' }}>🌼</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-[#087E8B] font-bold flex items-center justify-center gap-2">
          <span>💕</span>
          <span>Our Love Story</span>
          <span>💕</span>
        </p>

        <h2 id="love-story-title" className="font-script text-4xl sm:text-6xl md:text-7xl leading-tight text-[#C44A54] mt-2 [text-shadow:_0_1px_4px_rgba(231,111,121,0.2)]">
          From Little Moments to a Lifetime of Love
        </h2>

        <Divider />

        <p className="font-serif-display italic font-medium text-[#1D3B47] text-base sm:text-lg md:text-xl max-w-xl mx-auto leading-relaxed mt-2 [text-shadow:_0_1px_2px_rgba(255,255,255,0.9)]">
          “A little laughter, a little adventure, countless memories, and a love that was always meant to be.”
        </p>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Couple photo gallery"
          className="mx-auto mt-8 max-w-md sm:max-w-lg"
        >
          <figure
            className="touch-pan-y relative"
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
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            {/* ─── Vintage Polaroid Frame ─── */}
            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[390px] pt-4">
              {/* Semi-transparent Washi Tape Strip at Top */}
              <div
                className="absolute top-1 left-1/2 -translate-x-1/2 z-20 w-28 sm:w-32 h-6 sm:h-7
                           bg-[#F5E6CC]/85 backdrop-blur-[1px]
                           shadow-[0_1px_3px_rgba(0,0,0,0.12)]
                           transform -rotate-1 select-none pointer-events-none"
                style={{
                  clipPath: 'polygon(0% 4%, 4% 0%, 96% 0%, 100% 8%, 98% 92%, 94% 100%, 4% 100%, 0% 92%)',
                }}
              >
                {/* Washi tape subtle texture */}
                <div className="w-full h-full opacity-25 bg-[repeating-linear-gradient(45deg,transparent,transparent_3px,rgba(0,0,0,0.06)_3px,rgba(0,0,0,0.06)_6px)]" />
              </div>

              {/* Main Polaroid Card Container */}
              <div className="relative bg-[#FFFFFF] rounded-[3px] p-3 sm:p-4 pb-6 sm:pb-8 shadow-[0_16px_36px_rgba(0,0,0,0.14),0_4px_12px_rgba(0,0,0,0.06)] border border-stone-200/70 transition-transform duration-500 transform hover:scale-[1.01]">
                {/* Photo Area */}
                <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-stone-100 rounded-[2px] shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)]">
                  {/* Subtle staple / mounting mark in top-left */}
                  <div className="absolute top-2.5 left-2.5 z-10 w-3 h-0.5 bg-zinc-800/50 shadow-[0_1px_1px_rgba(255,255,255,0.7)]" />

                  <img
                    key={slide.id}
                    src={slide.src}
                    alt={'Photo ' + (active + 1) + ' of ' + slides.length}
                    style={{ objectPosition: slide.objectPosition || 'center center' }}
                    className="h-full w-full object-cover motion-safe:animate-fade-in"
                    decoding="async"
                    draggable={false}
                  />
                </div>

                {/* Polaroid Chin (Bottom Margin with Italic Caption in Quotes) */}
                <figcaption
                  aria-live="polite"
                  className="mt-4 sm:mt-5 px-2 text-center"
                >
                  <p className="font-serif-display italic font-semibold text-base sm:text-lg md:text-xl text-[#25323B] leading-snug tracking-wide">
                    “{slide.story}”
                  </p>
                </figcaption>
              </div>
            </div>
          </figure>

          {/* Carousel Controls: Previous / Next & Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
            {/* Previous Button */}
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
              className="flex size-10 items-center justify-center rounded-full border border-amber-300/80 bg-white/95 text-stone-700 shadow-sm hover:bg-amber-50 hover:text-stone-900 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            {/* Pagination Dots (Exactly 9 dots) */}
            <div className="flex items-center gap-1.5">
              {slides.map((s, index) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={'Show photo ' + (index + 1)}
                  aria-current={active === index ? 'true' : undefined}
                  onClick={() => setActive(index)}
                  className="grid size-6 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 cursor-pointer"
                >
                  <span
                    className={
                      'transition-all duration-300 rounded-full ' +
                      (active === index
                        ? 'size-2.5 bg-[#087E8B] shadow-[0_0_6px_rgba(8,126,139,0.5)]'
                        : 'size-2 bg-[#E6C665]/60 hover:bg-[#E6C665]')
                    }
                  />
                </button>
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
              className="flex size-10 items-center justify-center rounded-full border border-amber-300/80 bg-white/95 text-stone-700 shadow-sm hover:bg-amber-50 hover:text-stone-900 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 active:scale-95 cursor-pointer"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
