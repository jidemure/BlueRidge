'use client';

import Image from 'next/image';
import {
  CalendarCheck,
  ChevronRight,
  ClipboardCheck,
  Home,
  Receipt,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import {
  HERO_SPLIT_CARDS,
  HERO_TRUST_ITEMS,
  SITE_INFO,
  type HeroSplitCardItem,
  type HeroTrustItem,
} from '@/lib/site-data';

interface HeroProps {
  onSelectService?: (serviceName: string) => void;
}

function TrustIcon({ id }: { id: HeroTrustItem['id'] }) {
  if (id === 'licensed') {
    return <ShieldCheck className="h-[18px] w-[18px] shrink-0 text-white stroke-[1.75]" aria-hidden="true" />;
  }
  if (id === 'pricing') {
    return <Receipt className="h-[18px] w-[18px] shrink-0 text-white stroke-[1.75]" aria-hidden="true" />;
  }
  return <ClipboardCheck className="h-[18px] w-[18px] shrink-0 text-white stroke-[1.75]" aria-hidden="true" />;
}

function SplitCardIcon({ id }: { id: HeroSplitCardItem['id'] }) {
  if (id === 'repair') {
    return <Wrench className="h-[22px] w-[22px] shrink-0 text-[#da6828] stroke-[1.75]" aria-hidden="true" />;
  }
  if (id === 'maintenance') {
    return <CalendarCheck className="h-[22px] w-[22px] shrink-0 text-[#da6828] stroke-[1.75]" aria-hidden="true" />;
  }
  return <Home className="h-[22px] w-[22px] shrink-0 text-[#da6828] stroke-[1.75]" aria-hidden="true" />;
}

export default function Hero({ onSelectService }: HeroProps) {
  return (
    <section
      id="top"
      className="relative z-0 w-full overflow-x-clip bg-[#132836]"
    >
      <div className="relative flex min-h-[700px] w-full flex-col justify-end overflow-hidden px-[clamp(1rem,0.5rem+2.5vw,3.5rem)] pt-32 pb-10 tablet:min-h-[710px] tablet:pt-32 tablet:pb-8 desktop:min-h-[820px] desktop:pt-36 desktop:pb-16">
        {/* Full-bleed background photography */}
        <Image
          src="/images/hero-septic-v2.jpg"
          alt="Blue Ridge Septic & Well technician inspecting a concrete septic riser beside a white service truck in Western North Carolina"
          fill
          priority
          loading="eager"
          referrerPolicy="no-referrer"
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Exact Brisa home-2 responsive gradient overlay */}
        <div
          data-testid="hero-overlay"
          className="brisa-hero-overlay pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        />

        {/* Content container (1409px inner width at 1536px viewport, max 1440px) */}
        <div className="relative z-1 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-7 tablet:gap-8 desktop:flex-row desktop:items-end desktop:justify-between">
          {/* Left Intro column (55% on desktop, 100% on tablet/mobile) */}
          <div className="flex w-full min-w-0 flex-col items-start gap-7 tablet:gap-8 desktop:w-[55%]">
            <div className="flex w-full flex-col items-start gap-5">
              {/* Rating / Trust Pill */}
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#243d4b1f] bg-white py-[6px] pl-[10px] pr-[14px]">
                <Star
                  className="h-4 w-4 shrink-0 fill-[#d98b50] text-[#d98b50]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
                  {SITE_INFO.heroPillText}
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="brisa-hero-h1 w-full max-w-[680px] text-left text-white tablet:max-w-[65%] desktop:max-w-[680px]">
                <span>Septic &amp; well help in Asheville.</span>
                <span className="mt-1 block text-[#da6828] desktop:whitespace-nowrap">What do you need?</span>
              </h1>
            </div>

            {/* Primary Pill CTA matching Brisa framer-iHUYE */}
            <a
              href={SITE_INFO.phoneHref}
              className="group/cta relative inline-flex h-[52px] w-fit items-center justify-center overflow-clip rounded-full bg-[#da6828] p-[6px] text-white transition-colors hover:bg-[#c55b1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className="absolute left-[6px] top-[6px] z-1 flex h-[40px] w-[40px] items-center justify-end rounded-full bg-white pr-[10px] text-[#1e3a4c] transition-transform duration-200 group-hover/cta:translate-x-[2px]"
                aria-hidden="true"
              >
                <ChevronRight className="h-5 w-5" />
              </span>
              <span className="flex h-[40px] items-center justify-center whitespace-nowrap pl-[58px] pr-[18px] text-[15px] font-semibold leading-none tabular-nums">
                Call 24/7 · {SITE_INFO.phoneDisplay}
              </span>
            </a>

            {/* Trust Row */}
            <div className="flex w-full flex-col items-start gap-[10px] tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-4">
              {HERO_TRUST_ITEMS.map((item, idx) => (
                <div key={item.id} className="contents">
                  {idx > 0 && (
                    <span
                      className="hidden h-4 w-px shrink-0 bg-[#ffffff29] tablet:block"
                      aria-hidden="true"
                    />
                  )}
                  <div className="inline-flex w-fit items-center gap-2">
                    <TrustIcon id={item.id} />
                    <span className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-white">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Split Cards (30% min-w-360 vertical on desktop, 3-up horizontal on tablet, vertical on mobile) */}
          <div
            data-testid="hero-split-cards"
            className="flex w-full min-w-0 flex-col items-start rounded-[20px] bg-white px-5 py-1 shadow-[0_1px_2px_0_rgba(17,24,39,0.06),0_12px_32px_0_rgba(17,24,39,0.10)] tablet:max-w-full tablet:flex-row tablet:items-stretch tablet:px-2 tablet:py-4 desktop:w-[30%] desktop:min-w-[360px] desktop:flex-col desktop:items-start desktop:px-6 desktop:py-2"
          >
            {HERO_SPLIT_CARDS.map((card, idx) => (
              <div key={card.id} className="contents">
                {idx > 0 && (
                  <span
                    className="h-px w-full shrink-0 bg-[#243d4b1f] tablet:h-[124px] tablet:w-px desktop:h-px desktop:w-full"
                    aria-hidden="true"
                  />
                )}
                <a
                  href={card.href}
                  onClick={() => {
                    if (card.bookingValue && onSelectService) {
                      onSelectService(card.bookingValue);
                    }
                  }}
                  className="group/row flex w-full min-w-0 items-center gap-4 bg-white py-[18px] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1e3a4c] tablet:min-w-0 tablet:flex-1 tablet:flex-col tablet:items-start tablet:gap-3 tablet:px-4 tablet:py-2 desktop:w-full desktop:flex-none desktop:flex-row desktop:items-center desktop:gap-4 desktop:px-0 desktop:py-[18px]"
                >
                  <div className="flex shrink-0 items-center justify-between tablet:w-full desktop:contents">
                    <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#fdebdf]">
                      <SplitCardIcon id={card.id} />
                    </span>

                    <span
                      className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1e3a4c] text-white transition-colors duration-200 group-hover/row:bg-[#da6828] tablet:flex desktop:hidden"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover/row:translate-x-[2px]" />
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col items-start gap-1 tablet:w-full">
                    <h3 className="brisa-why-h3 w-full text-balance tracking-normal text-[#1e3a4c]">
                      {card.title}
                    </h3>
                    <p className="w-full text-[13px] font-medium leading-[1.5] text-[#4b5563] text-pretty">
                      {card.detail}
                    </p>
                  </div>

                  <span
                    className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#1e3a4c] text-white transition-colors duration-200 group-hover/row:bg-[#da6828] tablet:hidden desktop:flex"
                    aria-hidden="true"
                  >
                    <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover/row:translate-x-[2px]" />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
