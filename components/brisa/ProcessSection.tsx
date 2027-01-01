'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  MessageSquare,
  Search,
  Wrench,
} from 'lucide-react';
import { PROCESS_STEPS, SITE_INFO } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

const STEP_ICONS = [
  CalendarCheck,
  CheckCircle2,
  MessageSquare,
  Search,
  FileText,
  Wrench,
  ClipboardCheck,
];

const TIMING_LABELS: Record<string, string> = {
  'SAME DAY': 'Same day',
  'RIGHT AWAY': 'Right away',
  '20 MIN HEADS-UP': '20-min heads-up',
  'ON SITE': 'On site',
  'BEFORE WORK': 'Before work',
  'SAME VISIT': 'Same visit',
  'FOLLOW-UP': 'Follow-up',
};

const TOTAL_STEPS = PROCESS_STEPS.length;
const KNOB_SIZE = 16;

export default function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [progress, setProgress] = useState(0);
  const [railHeight, setRailHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const measureRail = () => {
      const h = railRef.current?.getBoundingClientRect().height ?? 0;
      setRailHeight((prev) => (Math.abs(prev - h) > 0.5 ? h : prev));
      return h;
    };

    let rafId = 0;

    if (prefersReducedMotion) {
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measureRail();
        setProgress(1);
        setActiveIndex(TOTAL_STEPS - 1);
      });
      const ro = new ResizeObserver(measureRail);
      if (railRef.current) ro.observe(railRef.current);
      return () => {
        if (rafId !== 0) window.cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }

    const updateProgress = () => {
      rafId = 0;
      const listEl = listRef.current;
      if (!listEl) return;

      measureRail();

      const rect = listEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.55;
      const endY = vh * 0.9;
      const totalTravel = Math.max(1, rect.height - (endY - startY));
      const nextProgress = Math.min(1, Math.max(0, (startY - rect.top) / totalTravel));

      setProgress((prev) =>
        Math.abs(prev - nextProgress) > 0.002 ? nextProgress : prev
      );

      const activeLineY = startY + nextProgress * (endY - startY);
      let nextActive = 0;
      for (let i = 0; i < itemRefs.current.length; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const itemRect = el.getBoundingClientRect();
        const itemTrigger = itemRect.top + itemRect.height * 0.5;
        if (itemTrigger <= activeLineY) {
          nextActive = i;
        }
      }

      if (nextProgress >= 0.96) {
        nextActive = TOTAL_STEPS - 1;
      }

      setActiveIndex((prev) => (prev !== nextActive ? nextActive : prev));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const ro = new ResizeObserver(scheduleUpdate);
    if (railRef.current) ro.observe(railRef.current);
    if (listRef.current) ro.observe(listRef.current);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      ro.disconnect();
    };
  }, []);

  const maxKnobY = Math.max(0, railHeight - KNOB_SIZE);
  const knobY = progress * maxKnobY;
  const fillPercent = Math.min(100, Math.max(0, progress * 100));

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative z-0 overflow-visible rounded-[20px] bg-[#f3f1ea] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px]">
        <div className="flex w-full flex-col items-start gap-[28px] tablet:flex-row tablet:gap-[24px] desktop:gap-[40px]">
          {/* Left sticky intro column */}
          <div className="relative flex w-full shrink-0 flex-col items-start gap-[28px] tablet:sticky tablet:top-[120px] tablet:w-[44%] tablet:gap-[40px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                <span
                  className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                  aria-hidden="true"
                />
                How it works
              </span>
              <h2
                id="how-it-works-heading"
                className="brisa-why-h2 w-full"
              >
                The Blue Ridge Visit: from first call to follow-up.
              </h2>
            </div>

            <div className="flex w-full flex-wrap items-center gap-[16px]">
              <BookOnlinePillButton
                href="#book"
                label="Book your visit"
                variant="primary"
              />
              <a
                href={SITE_INFO.phoneHref}
                className="font-sans text-[16px] font-normal leading-[1.6] text-[#1e3a4c] no-underline transition-colors duration-200 hover:text-[#da6828] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a4c] tabular-nums"
              >
                or call {SITE_INFO.phoneDisplay}
              </a>
            </div>

            <div className="relative aspect-[1.75/1] w-full overflow-hidden rounded-[16px] bg-[#0f2a20] tablet:aspect-[1.71071/1] tablet:rounded-[24px]">
              <Image
                src="/images/well-drilling-v2.jpg"
                alt="Truck-mounted well drilling rig set up beside a wooded mountain cabin"
                fill
                loading="eager"
                referrerPolicy="no-referrer"
                sizes="(max-width: 809px) 100vw, (max-width: 1440px) 44vw, 620px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Center scroll-driven vertical timeline rail */}
          <div
            ref={railRef}
            className="relative hidden w-[24px] shrink-0 self-stretch tablet:block"
            aria-hidden="true"
          >
            <div className="absolute bottom-0 left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-[2px] bg-[#243d4b1f]" />
            <div
              className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-[2px] bg-[#da6828]"
              style={{ height: `${fillPercent}%` }}
            />
            <div
              data-testid="process-timeline-knob"
              className="absolute left-1/2 top-0 h-[16px] w-[16px] rounded-full bg-[#1e3a4c] will-change-transform"
              style={{
                transform: `translate(-50%, ${knobY}px)`,
                boxShadow: '0 0 0 4px #f3f1ea',
              }}
            />
          </div>

          {/* Right numbered 01-07 steps column */}
          <div className="flex w-full flex-col items-start gap-[8px] tablet:min-w-0 tablet:flex-1">
            <ol
              ref={listRef}
              className="m-0 flex w-full list-none flex-col items-start gap-[16px] p-0"
            >
              {PROCESS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[index] ?? CalendarCheck;
                const isOn = index <= activeIndex;
                const timingLabel = TIMING_LABELS[step.timing] ?? step.timing;

                return (
                  <li
                    key={step.number}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    data-step-state={isOn ? 'on' : 'off'}
                    className={`w-full transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:opacity-100 motion-reduce:transition-none ${
                      isOn ? 'opacity-100' : 'opacity-100 tablet:opacity-55'
                    }`}
                  >
                    <article className="flex min-h-[220px] w-full flex-col items-start justify-between rounded-[20px] border border-[#243d4b1f] bg-white p-[28px]">
                      <div className="flex w-full items-start justify-between gap-[16px]">
                        <span className="brisa-step-num font-display font-bold tracking-normal text-[#da6828] tabular-nums">
                          {step.number}
                        </span>

                        <div className="flex items-center gap-[12px]">
                          <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#f8f4ee] px-[12px] py-[6px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                            {timingLabel}
                          </span>
                          <span className="flex h-[32px] w-[32px] shrink-0 items-end justify-end">
                            <Icon
                              className="h-[28px] w-[28px] text-[#1e3a4c]"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>

                      <div className="flex w-full flex-col items-start gap-[8px]">
                        <h3 className="brisa-step-h3 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
                          {step.title}
                        </h3>
                        <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-balance">
                          {step.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
