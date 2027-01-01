'use client';

import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { REPAIR_VS_REPLACE } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

interface RepairReplaceSectionProps {
  onSelectService?: (serviceName: string) => void;
}

const BADGE_LABELS: Record<string, string> = {
  'OFTEN ALL YOU NEED': 'Often all you need',
  'TWO OPTIONS': 'Two options',
};

export default function RepairReplaceSection({
  onSelectService,
}: RepairReplaceSectionProps) {
  const cards = [REPAIR_VS_REPLACE.repair, REPAIR_VS_REPLACE.replace];

  return (
    <section
      id="financing"
      aria-labelledby="repair-replace-heading"
      className="relative z-0 overflow-visible rounded-[20px] bg-[#f8f4ee] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px] desktop:flex-row desktop:items-start desktop:gap-[32px]">
        {/* Left sticky intro column */}
        <div className="relative flex w-full shrink-0 flex-col items-start gap-[28px] tablet:gap-[40px] desktop:sticky desktop:top-[120px] desktop:w-[1px] desktop:flex-1">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Repair or replace?
            </span>

            <h2
              id="repair-replace-heading"
              className="brisa-why-h2 w-full max-w-[720px]"
            >
              We&rsquo;ll tell you directly which one you need.
            </h2>

            <p className="w-full max-w-[400px] font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
              A technician inspects your tank, line, or well pump first and
              walks through both options in writing so you can decide with no
              pressure.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-[16px] border-t border-[#243d4b1f] pt-[28px] tablet:pt-[40px]">
            <h3 className="brisa-step-h3 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
              Financing available
            </h3>
            <p className="w-full max-w-[400px] font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
              Ask during your on-site quote about payment options for
              replacement drainfields and new drilled wells.
            </p>
            <BookOnlinePillButton
              href="#book"
              label="Ask about financing"
              variant="primary"
              onClick={() => onSelectService?.('Septic Installation')}
            />
          </div>
        </div>

        {/* Right stacked option cards */}
        <div className="flex w-full flex-col items-start gap-[16px] desktop:w-[1px] desktop:flex-[1.6]">
          {cards.map((card) => {
            const highlightLabel = BADGE_LABELS[card.badge] ?? card.badge;

            return (
              <article
                key={card.label}
                className="w-full overflow-clip rounded-[20px] border border-[#243d4b1f] bg-white p-[24px]"
              >
                <div className="flex w-full flex-col items-start gap-[20px]">
                  <div className="flex w-full flex-col items-start gap-[12px] md:flex-row md:flex-nowrap md:justify-between md:gap-[24px]">
                    <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[6px]">
                      <h3 className="brisa-card-h3 brisa-card-title font-display font-bold text-[#1e3a4c]">
                        {card.label}
                      </h3>
                      <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
                        {card.subtitle}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center rounded-full bg-[#fdebdf] px-[12px] py-[6px]">
                      <span className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#b04100]">
                        {highlightLabel}
                      </span>
                    </span>
                  </div>

                  <div className="relative h-[240px] w-full overflow-clip rounded-[14px] bg-[#f3f1ea] tablet:h-[320px] desktop:h-[360px]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      loading="eager"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1199px) 100vw, 800px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex w-full flex-col items-start gap-[24px] tablet:items-end">
                    <ul className="m-0 flex w-full list-none flex-col items-start gap-[14px] p-0">
                      {card.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex w-full items-center gap-[10px]"
                        >
                          <CheckCircle2
                            className="h-[20px] w-[20px] shrink-0 text-[#b8652e]"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-balance">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#book"
                      onClick={() => onSelectService?.(card.bookingValue)}
                      className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-[#da6828] px-[24px] font-sans text-[15px] font-semibold leading-none text-white no-underline transition-colors duration-200 hover:bg-[#c55b1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#da6828] tablet:w-fit"
                    >
                      {card.cta}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
