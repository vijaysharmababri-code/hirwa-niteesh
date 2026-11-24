import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

const WIDTH = 320;
const HEIGHT = 280;
const HEART = 'M160 52 C128 1 54 3 25 49 C-17 116 31 180 160 270 C289 180 337 116 295 49 C266 3 192 1 160 52 Z';
const REVEAL_THRESHOLD = 0.7;
const BRUSH_WIDTH = 44;

interface ScratchCardProps {
  revealed: boolean;
  onRevealed: () => void;
  dateText?: string;
  hashtag?: string;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({
  revealed,
  onRevealed,
  dateText = '1st January 2027',
  hashtag = '#NitzyReeva',
}) => {
  const shineId = useId();
  const [hasStarted, setHasStarted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const totalCoverage = useRef(0);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const frame = useRef<number | null>(null);

  useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (revealed || !ctx) return;
    contextRef.current = ctx;

    const heart = new Path2D(HEART);
    const pink = ctx.createLinearGradient(32, 8, 240, 272);
    pink.addColorStop(0, '#ffdae7');
    pink.addColorStop(0.43, '#e675a0');
    pink.addColorStop(1, '#a83264');

    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.save();
    ctx.clip(heart);
    ctx.fillStyle = pink;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = ctx.createRadialGradient(89, 49, 2, 89, 49, 108);
    glow.addColorStop(0, 'rgba(255, 250, 252, 0.56)');
    glow.addColorStop(1, 'rgba(255, 250, 252, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = '#661638';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 27px Georgia, serif';
    ctx.fillText('Scratch Here', WIDTH / 2, 124);
    ctx.restore();

    const pixels = ctx.getImageData(0, 0, WIDTH, HEIGHT).data;
    totalCoverage.current = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      totalCoverage.current += pixels[i];
    }

    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      contextRef.current = null;
      pointer.current = null;
    };
  }, [revealed]);

  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = contextRef.current;
    if (!ctx) return;

    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * WIDTH / rect.width;
    const y = (event.clientY - rect.top) * HEIGHT / rect.height;
    const previous = pointer.current;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    if (previous) {
      ctx.lineWidth = BRUSH_WIDTH;
      ctx.lineCap = 'round';
      ctx.moveTo(previous.x, previous.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, BRUSH_WIDTH / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    pointer.current = { id: event.pointerId, x, y };

    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const pixels = ctx.getImageData(0, 0, WIDTH, HEIGHT).data;
      let remainingCoverage = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        remainingCoverage += pixels[i];
      }

      if (1 - remainingCoverage / totalCoverage.current >= REVEAL_THRESHOLD) {
        onRevealed();
        confetti({
          particleCount: 95,
          spread: 75,
          origin: { y: 0.65 },
          colors: ['#f5a8c6', '#d44f83', '#ffdee9', '#fff8fb'],
          disableForReducedMotion: true,
        });
      }
    });
  };

  const stopScratching = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointer.current?.id === event.pointerId) pointer.current = null;
  };

  return (
    <div className="mx-auto w-full max-w-[380px] select-none text-center">
      <div className="relative aspect-[8/7] drop-shadow-[0_12px_18px_rgba(152,48,94,0.24)]">
        <svg viewBox="0 0 320 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d={HEART} fill="#fff0f6" />
        </svg>

        {revealed ? (
          <div className="absolute inset-x-[10%] top-[30%] sm:top-[32%] flex animate-fade-in flex-col items-center justify-center text-center gap-1.5" aria-live="polite">
            <h3 className="font-script text-3xl sm:text-4xl md:text-[2.6rem] leading-tight text-[#831843] [text-shadow:_0_1px_4px_rgba(231,111,121,0.25)]">
              {dateText}
            </h3>
            <p className="font-cinzel text-sm sm:text-base font-bold tracking-[0.2em] text-[#087E8B] uppercase">
              {hashtag}
            </p>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            aria-label="Scratch the pink heart to reveal the date"
            onPointerDown={(event) => {
              if (pointer.current || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              setHasStarted(true);
              scratch(event);
            }}
            onPointerMove={(event) => {
              if (pointer.current?.id === event.pointerId) scratch(event);
            }}
            onPointerUp={stopScratching}
            onPointerCancel={stopScratching}
            onLostPointerCapture={stopScratching}
            className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />
        )}
        {!revealed && !hasStarted && (
          <svg viewBox="0 0 320 280" className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden" aria-hidden="true">
            <defs>
              <linearGradient id={shineId}>
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <clipPath id={shineId + '-heart'}>
                <path d={HEART} />
              </clipPath>
            </defs>
            <g clipPath={'url(#' + shineId + '-heart)'}>
              <rect x="-155" y="0" width="105" height="320" fill={'url(#' + shineId + ')'}>
                <animateTransform attributeName="transform" type="translate" values="0 0; 490 0; 490 0" keyTimes="0; 0.52; 1" dur="3.4s" repeatCount="indefinite" />
              </rect>
            </g>
          </svg>
        )}
      </div>

      {revealed && (
        <p className="mt-3 font-cinzel text-xs font-semibold tracking-wider text-[#8e2854] sm:text-sm">
          Date Revealed With Love
        </p>
      )}
    </div>
  );
};
