'use client';

import { useEffect, useRef, useState } from 'react';

export interface RevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  const threshold = options.threshold ?? 0.01;
  const rootMargin = options.rootMargin ?? '0px 0px 80px 0px';

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const revealIfPastOrVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (revealIfPastOrVisible()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 80) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    const onScrollCheck = () => {
      if (revealIfPastOrVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollCheck);
      }
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, [threshold, rootMargin]);

  return { ref, revealed };
}
