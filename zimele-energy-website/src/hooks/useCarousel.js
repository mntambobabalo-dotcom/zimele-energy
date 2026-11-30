import { useEffect, useState } from 'react';

export function useCarousel(length, intervalMs, canPlay) {
  const [index, setIndex] = useState(0);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => {
    if (!canPlay || !pageVisible || length < 2) return;
    const timer = window.setTimeout(
      () => setIndex((previous) => (previous + 1) % length),
      intervalMs,
    );
    return () => window.clearTimeout(timer);
  }, [index, canPlay, pageVisible, length, intervalMs]);
  const goTo = (next) => setIndex(((next % length) + length) % length);
  return { index, goTo };
}
