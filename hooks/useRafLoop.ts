'use client';

import { useEffect, useRef, useState } from 'react';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    const frame = requestAnimationFrame(apply);
    mq.addEventListener?.('change', apply);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener?.('change', apply);
    };
  }, []);

  return reduced;
}

/**
 * Delta-clamped requestAnimationFrame horizontal marquee offset driver.
 * Pauses smoothly while hovered/focused and disables motion on reduced-motion.
 */
export function useMarqueeLoop(
  speedPxPerSec: number,
  paused: boolean,
  reduced: boolean
) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduced) {
      if (el) el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;
    lastTimeRef.current = null;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      if (!pausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += speedPxPerSec * dt;
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          el.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [speedPxPerSec, reduced]);

  return trackRef;
}

/**
 * Subtle scroll-linked hero parallax CSS variable driver (0px to 24px).
 */
export function useHeroParallax(maxPx = 22) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      document.documentElement.style.setProperty('--hero-parallax', '0px');
      return;
    }

    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      const ratio = Math.min(Math.max(y / 650, 0), 1);
      const offset = (ratio * maxPx).toFixed(2);
      document.documentElement.style.setProperty(
        '--hero-parallax',
        `${offset}px`
      );
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [maxPx]);
}
