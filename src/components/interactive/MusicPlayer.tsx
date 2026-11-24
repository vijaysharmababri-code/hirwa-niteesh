import React, { forwardRef, useImperativeHandle } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

interface MusicPlayerProps {
  play: boolean;
  src?: string;
}

export interface MusicPlayerHandle {
  start: () => Promise<boolean>;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(({
  play,
  src = '/audio/background.mp3',
}, ref) => {
  const { audioRef, isPlaying, isMuted, playbackError, start, toggleMute } = useAudio(src);
  useImperativeHandle(ref, () => ({ start }), [start]);

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" loop playsInline />
      {play && playbackError && (
        <p role="status" className="fixed bottom-20 right-5 z-50 max-w-[240px] rounded-xl bg-pink-900/95 px-4 py-3 text-sm text-white shadow-elegant">
          Tap the music button to retry playback.
        </p>
      )}
      {play && (
        <button
          type="button"
          aria-label={!isPlaying ? 'Play background music' : isMuted ? 'Unmute background music' : 'Mute background music'}
          onClick={toggleMute}
          className="fixed bottom-5 right-5 z-50 h-12 w-12 rounded-full bg-pink-900 hover:bg-pink-800 text-white border border-pink-300/50 backdrop-blur-md shadow-elegant flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        >
          {!isPlaying ? <Play className="h-5 w-5 text-white" /> : isMuted ? (
            <VolumeX className="h-5 w-5 text-pink-200 group-hover:text-white transition-colors" />
          ) : (
            <div className="relative flex items-center justify-center">
              <Volume2 className="h-5 w-5 text-white animate-pulse group-hover:text-pink-100 transition-colors" />
              <span className="absolute -inset-1 rounded-full border border-pink-300/60 animate-ping pointer-events-none opacity-45" />
            </div>
          )}
        </button>
      )}
    </>
  );
});

MusicPlayer.displayName = 'MusicPlayer';
