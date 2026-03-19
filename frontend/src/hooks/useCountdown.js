import { useEffect, useMemo, useState } from 'react';

const normalize = (target) => {
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return { hours, mins, secs, done: totalSeconds <= 0 };
};

export const useCountdown = (initialMs = 2 * 60 * 60 * 1000) => {
  const targetTime = useMemo(() => Date.now() + initialMs, [initialMs]);
  const [time, setTime] = useState(() => normalize(targetTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(normalize(targetTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  return time;
};
