import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

interface MusicPlayerProps {
  play: boolean;
  src?: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  play,
  src = '/audio/background.mp3',
}) => {
  const { audioRef, isPlaying, isMuted, toggleMute } = useAudio(src, play);

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />
      {play && (
        <button
          type="button"
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          onClick={toggleMute}
          className="fixed bottom-5 right-5 z-50 h-12 w-12 rounded-full bg-slate-900/85 text-amber-200 border border-amber-300/40 backdrop-blur-md shadow-elegant flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
          ) : (
            <div className="relative flex items-center justify-center">
              <Volume2 className="h-5 w-5 text-amber-300 animate-pulse group-hover:text-amber-200 transition-colors" />
              <span className="absolute -inset-1 rounded-full border border-amber-400/50 animate-ping pointer-events-none opacity-40" />
            </div>
          )}
        </button>
      )}
    </>
  );
};
