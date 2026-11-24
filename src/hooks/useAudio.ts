import { useState, useRef, useEffect, useCallback } from 'react';

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingPlay = useRef<Promise<boolean> | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackError, setPlaybackError] = useState(false);

  // Call synchronously from the invitation tap to retain browser user activation.
  const start = useCallback((): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio || audio.muted) return Promise.resolve(false);
    if (pendingPlay.current) return pendingPlay.current;
    if (!audio.paused && !audio.ended) return Promise.resolve(true);
    setPlaybackError(false);
    if (audio.error) audio.load();
    audio.volume = 0.65;
    audio.loop = true;
    const attempt = audio.play()
      .then(() => {
        setIsPlaying(!audio.paused);
        return !audio.paused;
      })
      .catch(() => {
        setIsPlaying(false);
        setPlaybackError(true);
        return false;
      })
      .finally(() => { pendingPlay.current = null; });
    pendingPlay.current = attempt;
    return attempt;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;
    audio.loop = true;
    // Keep the button in sync with real playback, including interruptions.
    const playing = () => { setIsPlaying(true); setPlaybackError(false); };
    const paused = () => setIsPlaying(false);
    const failed = () => { setIsPlaying(false); setPlaybackError(true); };
    const volumeChanged = () => setIsMuted(audio.muted);
    audio.addEventListener('playing', playing);
    audio.addEventListener('pause', paused);
    audio.addEventListener('error', failed);
    audio.addEventListener('volumechange', volumeChanged);
    return () => {
      audio.removeEventListener('playing', playing);
      audio.removeEventListener('pause', paused);
      audio.removeEventListener('error', failed);
      audio.removeEventListener('volumechange', volumeChanged);
      audio.pause();
    };
  }, [src]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.muted || audio.paused) {
      audio.muted = false;
      setIsMuted(false);
      start();
      return;
    }
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, [start]);

  return {
    audioRef,
    isPlaying,
    isMuted,
    playbackError,
    start,
    toggleMute,
  };
}
