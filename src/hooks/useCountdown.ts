import { useState, useEffect } from 'react';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function useCountdown(targetDateStr: string): CountdownTime {
  const calculateTime = (): CountdownTime => {
    const target = new Date(targetDateStr).getTime();
    let difference = target - Date.now();

    // If target demo date has passed relative to current clock,
    // gracefully project forward so clients and testers see active ticking numbers
    if (difference <= 0) {
      const projected = new Date(targetDateStr);
      const now = new Date();
      let targetYear = now.getFullYear();
      projected.setFullYear(targetYear);
      if (projected.getTime() <= now.getTime()) {
        projected.setFullYear(targetYear + 1);
      }
      difference = Math.max(0, projected.getTime() - now.getTime());
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: difference <= 0,
    };
  };

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateStr]);

  return timeLeft;
}
