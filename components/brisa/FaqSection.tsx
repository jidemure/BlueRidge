'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, SITE_INFO } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

export default function FaqSection() {
  const [openNumber, setOpenNumber] = useState<string>('01');

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-0 overflow-visible rounded-[20px] bg-[#f3f1ea] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px]">
        <div className="flex w-full flex-col items-start gap-[28px] tablet:gap-[40px] desktop:flex-row desktop:gap-[56px]">
          <div className="relative flex w-full flex-col items-start gap-[28px] desktop:sticky desktop:top-[120px] desktop:w-[1px] desktop:flex-1">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                <span
                  className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                  aria-hidden="true"
                />
                FAQ
              </span>
              <h2
                id="faq-heading"
                className="brisa-why-h2 w-full text-balance text-[#1e3a4c]"
              >
                Questions homeowners ask us.
              </h2>
            </div>

            <div className="flex w-full flex-col items-start gap-[16px] rounded-[16px] border border-[#243d4b1f] bg-white p-[16px] tablet:flex-row tablet:items-end tablet:gap-[24px] tablet:rounded-[20px] tablet:p-[24px] desktop:flex-col desktop:items-start desktop:gap-[16px]">
              <div className="flex w-full flex-col items-start gap-[8px] tablet:w-[1px] tablet:flex-1 desktop:w-full desktop:flex-none desktop:gap-[16px]">
                <h3 className="brisa-step-h3 w-full font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
                  Still have questions?
                </h3>
                <p className="w-full font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-balance">
                  Give us a quick call. We are happy to talk through tank
                  location, pump symptoms, or permitting.
                </p>
              </div>

              <BookOnlinePillButton
                href={SITE_INFO.phoneHref}
                label={`Call ${SITE_INFO.phoneDisplay}`}
                variant="primary"
              />
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[12px] desktop:w-[1px] desktop:flex-[1.6]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openNumber === item.number;
              const panelId = `faq-panel-${item.number}`;
              const btnId = `faq-btn-${item.number}`;

              return (
                <div
                  key={item.number}
                  className="w-full overflow-clip border-b border-[#243d4b1f]"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenNumber((prev) =>
                        prev === item.number ? '' : item.number
                      )
                    }
                    className="group flex w-full cursor-pointer items-start gap-[12px] bg-transparent py-[28px] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1e3a4c]"
                  >
                    <span className="w-[28px] shrink-0 pt-[3px] font-sans text-[13px] font-medium leading-[1.5] text-[#6b7280] tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="brisa-step-h3 min-w-0 flex-1 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] transition-colors group-hover:text-[#da6828] tablet:text-[20px]">
                      {item.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? 'border-[#1e3a4c] bg-[#1e3a4c] text-white'
                          : 'border-[#243d4b1f] bg-transparent text-[#1e3a4c]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus
                          className="h-[16px] w-[16px]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="h-[16px] w-[16px]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    data-open={isOpen}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="max-w-[600px] pb-[28px] pl-[clamp(1.25rem,0.5rem+3.8vw,2.5rem)] pr-[clamp(0.5rem,0.1rem+3.5vw,3.25rem)] font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-balance">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
