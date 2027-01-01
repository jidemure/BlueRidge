'use client';

import Image from 'next/image';
import { Calendar, CheckCircle2, Percent, Shield, Zap } from 'lucide-react';
import { CARE_PLAN_BENEFITS, SITE_INFO } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

const ICON_MAP = {
  calendar: Calendar,
  percent: Percent,
  zap: Zap,
  shield: Shield,
};

interface ComfortClubSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export default function ComfortClubSection({
  onSelectService,
}: ComfortClubSectionProps) {
  return (
    <section
      id="maintenance"
      aria-labelledby="care-plan-heading"
      className="relative z-0 overflow-clip rounded-[20px] bg-[#f3f1ea] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px] desktop:flex-row desktop:items-stretch desktop:gap-[56px]">
        {/* Left photo column */}
        <div className="relative aspect-[0.972222/1] min-h-[360px] w-full overflow-clip rounded-[16px] bg-[#14201a] tablet:aspect-auto tablet:h-[460px] tablet:rounded-[24px] desktop:h-auto desktop:min-h-[560px] desktop:w-[1px] desktop:flex-1 desktop:self-stretch">
          <Image
            src="/images/septic-yard-care-v2.jpg"
            alt="Healthy green lawn with flush concrete septic riser lid at a Blue Ridge mountain home"
            fill
            loading="eager"
            referrerPolicy="no-referrer"
            sizes="(max-width: 1199px) 100vw, 1280px"
            className="object-cover object-center"
          />

          {/* Top-left floating pill */}
          <div className="absolute top-[16px] left-[16px] z-[1] inline-flex items-center gap-[8px] rounded-full bg-white py-[8px] pr-[14px] pl-[10px] tablet:top-[20px] tablet:left-[20px]">
            <CheckCircle2
              className="h-[18px] w-[18px] shrink-0 text-[#da6828]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
              Scheduled for you
            </span>
          </div>

          {/* Bottom-left floating summary card */}
          <div className="absolute bottom-[16px] left-[16px] z-[1] flex w-max max-w-[calc(100%-32px)] flex-col items-start gap-[6px] rounded-[16px] bg-white p-[16px] shadow-[0_1px_2px_0_#1118270f,0_12px_32px_0_#1118271a] tablet:bottom-[20px] tablet:left-[20px] tablet:px-[24px] tablet:py-[20px]">
            <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              Care Plan
            </p>
            <p className="brisa-stat-value text-[#1e3a4c]">Annual</p>
            <p className="font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
              Sized for your tank &amp; household
            </p>
          </div>
        </div>

        {/* Right copy column */}
        <div className="flex w-full flex-col items-start justify-center gap-[28px] desktop:w-[1px] desktop:flex-1">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Care Plan
            </span>

            <h2
              id="care-plan-heading"
              className="brisa-why-h2 w-full text-balance text-[#1e3a4c]"
            >
              Scheduled checks. Fewer repairs.
            </h2>

            <p className="w-full max-w-[600px] font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
              A practical maintenance plan for mountain soils, seasonal rain
              swings, and busy guest weekends, catching issues before a backup
              starts.
            </p>
          </div>

          {/* 2x2 benefits grid */}
          <div className="grid w-full grid-cols-1 gap-0 tablet:grid-cols-2 tablet:gap-[32px]">
            {CARE_PLAN_BENEFITS.map((benefit) => {
              const Icon = ICON_MAP[benefit.icon];
              return (
                <div
                  key={benefit.title}
                  className="flex h-full w-full flex-col items-start gap-[16px] border-t border-[#243d4b1f] pt-[24px] pb-[24px] tablet:pb-0"
                >
                  <span className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#fdebdf] text-[#b04100]">
                    <Icon
                      className="h-[22px] w-[22px]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex w-full flex-col items-start gap-[6px]">
                    <h3 className="brisa-step-h3 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
                      {benefit.title}
                    </h3>
                    <p className="font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA row */}
          <div className="flex w-full flex-wrap items-center gap-[16px]">
            <BookOnlinePillButton
              href="#book"
              label="Ask about Care Plan"
              variant="primary"
              onClick={() => onSelectService?.('Maintenance Plan')}
            />
            <a
              href={SITE_INFO.phoneHref}
              className="font-sans text-[16px] font-normal leading-[1.6] text-[#1e3a4c] tabular-nums no-underline transition-colors hover:text-[#da6828] hover:underline"
            >
              Questions? Call {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
