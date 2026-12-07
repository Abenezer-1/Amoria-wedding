import { useEffect, useState } from 'react';
import { calculateCountdown, type CountdownValues } from '@/utils/countdown';

export function useCountdown(
  weddingDate: string,
  weddingStartTime: string,
  timezone: string,
  enabled = true
): CountdownValues {
  const [countdown, setCountdown] = useState<CountdownValues>(() =>
    calculateCountdown(weddingDate, weddingStartTime, timezone)
  );

  useEffect(() => {
    if (!enabled || !weddingDate) return;

    const update = () => {
      setCountdown(calculateCountdown(weddingDate, weddingStartTime, timezone));
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [weddingDate, weddingStartTime, timezone, enabled]);

  return countdown;
}
