import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig.js';
import { normaliseFuelFeed } from '../lib/fuel.js';

export function useFuelPrices() {
  const [feed, setFeed] = useState({ status: 'loading', prices: [] });
  useEffect(() => {
    const controller = new AbortController();
    let running = false;
    const refresh = async () => {
      if (running) return;
      running = true;
      try {
        const response = await fetch(siteConfig.fuel.feedUrl, {
          signal: controller.signal,
          cache: 'no-cache',
        });
        if (!response.ok) throw new Error('Price update unavailable.');
        const data = normaliseFuelFeed(await response.json());
        if (!controller.signal.aborted)
          setFeed({ status: data.prices.length ? 'ready' : 'empty', prices: data.prices });
      } catch (error) {
        if (error.name !== 'AbortError' && !controller.signal.aborted)
          setFeed({ status: 'error', prices: [] });
      } finally {
        running = false;
      }
    };
    refresh();
    const timer = window.setInterval(refresh, siteConfig.fuel.refreshMs);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);
  return feed;
}
