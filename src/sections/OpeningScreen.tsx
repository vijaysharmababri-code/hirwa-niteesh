import React, { useRef, useState, useCallback, useEffect } from 'react';
import { weddingData } from '@/data/weddingData';

type Phase = 'ready' | 'playing' | 'ended';

interface OpeningScreenProps {
  onOpen: () => void;
  onFinished: () => void;
  onContinue: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onOpen, onFinished, onContinue }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>('ready');
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const handleVideoEnd = useCallback(() => {
    setPhase('ended');
    onFinished();
  }, [onFinished]);

  useEffect(() => {
    // Dispatch immediately so mobile browsers that defer video preload never block the UI.
    window.dispatchEvent(new Event('invitation-ready'));
  }, []);

  useEffect(() => {
    if (videoFailed) {
      handleVideoEnd();
    }
  }, [videoFailed, handleVideoEnd]);

  // Safety net: if a device stalls after tapping Play, never trap the guest on the opening screen.
  useEffect(() => {
    if (phase !== 'playing') return;
    const stallTimeout = window.setTimeout(() => {
      const v = videoRef.current;
      if (!v || v.paused || v.ended || v.readyState < 2) {
        handleVideoEnd();
      }
    }, 8000);
    return () => window.clearTimeout(stallTimeout);
  }, [phase, handleVideoEnd]);

  const handleTap = () => {
    const video = videoRef.current;
    if (phase !== 'ready') return;
    if (!video) {
      onOpen();
      handleVideoEnd();
      return;
    }

    setPhase('playing');
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Retry once after ensuring load(), otherwise gracefully proceed to invitation.
        video.load();
        video.muted = true;
        video.play().catch(handleVideoEnd);
      });
    }
    // Start the audible track inside the user's tap handler.
    onOpen();
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-gradient-to-br from-[#d4eee9] via-[#f4faf8] to-[#f4e4cf]">
      {videoFailed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center text-sage-deep">
          <p className="font-cinzel text-sm tracking-[0.2em] uppercase">Together with our families</p>
          <h1 className="font-serif-display text-5xl">{weddingData.couple.bride.name} &amp; {weddingData.couple.groom.name}</h1>
          <p className="font-serif-display text-xl">Your invitation is ready</p>
        </div>
      )}
      {/* Envelope Video — always visible, plays inline across iOS/Android/in-app WebViews */}
      <video
        ref={videoRef}
        src={weddingData.assets.envelopeVideo}
        className={`absolute inset-0 w-full h-full object-cover ${videoFailed ? 'hidden' : ''}`}
        playsInline
        webkit-playsinline="true"
        x5-playsinline="true"
        muted
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onLoadedData={() => setVideoReady(true)}
        onCanPlay={() => setVideoReady(true)}
        onPlaying={() => setVideoReady(true)}
        onEnded={handleVideoEnd}
        onError={() => setVideoFailed(true)}
      />

      {/* Tap to Play overlay — shown before video starts */}
      {phase === 'ready' && (
        <button type="button" onClick={handleTap} className="absolute inset-0 z-20 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white">
          <span className="absolute left-1/2 inline-flex -translate-x-1/2 -translate-y-full whitespace-nowrap h-9 items-center rounded-full border border-white/75 bg-white/10 px-8 font-serif-display text-[15px] font-bold leading-none tracking-wide text-white shadow-[0_4px_18px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-sm [text-shadow:0_1px_4px_#000,0_0_10px_#000]"
            style={{ top: 'min(calc(50% + max(16vh, 28.44vw) - 12px), calc(100% - max(24px, env(safe-area-inset-bottom))))' }}
          >
            <span className="inline-block motion-safe:animate-fade-up">Tap to Open</span>
          </span>
        </button>
      )}

      {/* Scroll-down indicator on last frame */}
      {phase === 'ended' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-end pointer-events-none">
          {/* Bottom gradient for readability */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={onContinue}
            className="relative mb-10 sm:mb-14 flex flex-col items-center gap-2 pointer-events-auto
                       cursor-pointer outline-none focus:outline-none"
            aria-label="Scroll down to view invitation"
          >
            <span className="motion-safe:animate-fade-up text-white/90 font-cinzel text-xs sm:text-sm tracking-[0.25em] uppercase
                           [text-shadow:_0_1px_8px_rgba(0,0,0,0.6)]">
              Scroll Down
            </span>

            {/* Triple bouncing chevrons */}
            <div className="flex flex-col items-center gap-0">
              <svg className="w-6 h-6 text-white/80 animate-bounce-slow" style={{ animationDelay: '0ms' }}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              <svg className="w-6 h-6 text-white/60 animate-bounce-slow -mt-2" style={{ animationDelay: '150ms' }}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              <svg className="w-6 h-6 text-white/40 animate-bounce-slow -mt-2" style={{ animationDelay: '300ms' }}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
