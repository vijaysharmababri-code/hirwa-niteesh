import React, { useMemo } from 'react';

const PETAL_GRADIENTS = [
  { fill: 'url(#whitePetalGrad)', stroke: 'rgba(203, 213, 225, 0.5)' },
  { fill: 'url(#pinkPetalGrad)', stroke: 'rgba(221, 151, 182, 0.35)' },
  { fill: 'url(#blushPetalGrad)', stroke: 'rgba(218, 164, 189, 0.35)' },
  { fill: 'url(#pureWhiteGrad)', stroke: 'rgba(226, 232, 240, 0.6)' },
];

const SPARKLE_COLORS = ['#f7e2ad', '#ffffff', '#f1cde0', '#fff1c9', '#edb2cc'];

const PetalSvg: React.FC<{ colorIdx: number; size: number }> = ({ colorIdx, size }) => {
  const gradient = PETAL_GRADIENTS[colorIdx % PETAL_GRADIENTS.length];
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 24 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="whitePetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#fce7f3" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="pinkPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fce0ed" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#f5bed7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#e8a4c3" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="blushPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fce7f3" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f5bed7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#edb2cc" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="pureWhiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M 12,2 C 19,7 24,16 22,24 C 20,30 14,33 12,34 C 10,33 4,30 2,24 C 0,16 5,7 12,2 Z"
        fill={gradient.fill}
        stroke={gradient.stroke}
        strokeWidth="0.8"
      />
      <path
        d="M 12,6 C 12,18 12,26 12,31"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

const SparkleSvg: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    className="animate-pulse drop-shadow-md"
  >
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

interface PetalsOverlayProps {
  count?: number;
}

export const PetalsOverlay: React.FC<PetalsOverlayProps> = ({ count = 36 }) => {
  const items = useMemo(() => {
    return Array.from({ length: count }).map((_, idx) => {
      const isSparkle = idx % 3 === 0;
      const left = (idx * 2.7 + (idx % 7) * 4.3) % 96 + 2; // deterministic distributed positions
      const duration = isSparkle ? 8 + (idx % 5) * 2 : 12 + (idx % 6) * 2.5;
      const delay = (idx * 0.7) % 10;
      const size = isSparkle ? 10 + (idx % 4) * 3 : 10 + (idx % 5) * 2;
      const color = SPARKLE_COLORS[idx % SPARKLE_COLORS.length];

      return {
        id: idx,
        isSparkle,
        left,
        duration,
        delay,
        size,
        color,
      };
    });
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float-petal opacity-85"
          style={{
            left: `${item.left}%`,
            top: '-10vh',
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.isSparkle ? (
            <SparkleSvg size={item.size} color={item.color} />
          ) : (
            <PetalSvg colorIdx={item.id} size={item.size} />
          )}
        </div>
      ))}
    </div>
  );
};
