import Image from 'next/image';
import {
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  Droplets,
  Flame,
  Gauge,
  Hammer,
  HardHat,
  Waves,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_CARDS } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';
import Reveal from './Reveal';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'septic-pumping': Droplets,
  'septic-repair': Wrench,
  'septic-install': HardHat,
  'well-drilling': Hammer,
  'well-pumps': Gauge,
  inspections: ClipboardCheck,
  'maintenance-plans': CalendarCheck,
  drainfield: Waves,
};

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative z-0 rounded-[20px] bg-[#f3f1ea] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] tablet:gap-[40px] desktop:flex-row desktop:items-start desktop:gap-[24px]">
        {/* Left sticky column (340px exact Brisa width) */}
        <div className="flex w-full flex-col items-start gap-[28px] rounded-[16px] tablet:rounded-[20px] desktop:sticky desktop:top-[120px] desktop:w-[340px] desktop:shrink-0">
          <Reveal className="flex w-full flex-col items-start gap-[28px]">
            <div className="flex flex-col items-start gap-[16px]">
              <span className="inline-flex items-center gap-[8px] text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                <span
                  className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                  aria-hidden="true"
                />
                Our Services
              </span>
              <h2 className="brisa-why-h2">
                Every tank. Every well. Covered.
              </h2>
              <p className="text-[15px] leading-[1.55] text-[#4b5563]">
                One team for septic pumping, drainfield repairs, inspections,
                well drilling, and pump replacements. We diagnose first and
                explain options plainly.
              </p>
            </div>

            <BookOnlinePillButton
              href="#book"
              label="Talk to a technician"
              variant="primary"
            />

            <div className="group relative aspect-[17/16] w-full overflow-hidden rounded-[14px] desktop:h-[320px] desktop:w-[340px] desktop:aspect-auto">
              <Image
                src="/images/well-pressure-tank-v2.jpg"
                alt="Clean residential well pressure tank and copper manifold"
                fill
                loading="eager"
                referrerPolicy="no-referrer"
                sizes="(max-width: 1199px) 100vw, 340px"
                className="photo-zoom object-cover object-center"
              />
            </div>
          </Reveal>
        </div>

        {/* Right 2-column 8-card grid + navy commercial companion bar */}
        <div className="flex min-w-0 w-full flex-1 flex-col gap-[16px]">
          <div className="grid grid-cols-1 gap-[16px] tablet:grid-cols-2">
            {SERVICE_CARDS.map((card, index) => {
              const Icon = SERVICE_ICONS[card.id] ?? Wrench;
              const isFeatured = Boolean(card.featured);

              return (
                <Reveal
                  key={card.id}
                  delayMs={(index % 4) * 40}
                  className="flex h-full"
                >
                  <a
                    href="#book"
                    onClick={() => onSelectService?.(card.bookingValue)}
                    aria-label={`${card.ctaLabel} for ${card.title}`}
                    className={`group flex h-full w-full flex-col justify-between gap-[18px] overflow-clip rounded-[20px] border p-[24px] no-underline transition-colors duration-200 ${
                      isFeatured
                        ? 'border-[#da6828] bg-[#fdebdf] hover:bg-[#fcddc7]/70'
                        : 'border-[#243d4b1f] bg-white hover:border-[#1e3a4c]/35'
                    }`}
                  >
                    {/* Card Head (.framer-1qg5dus) */}
                    <div className="flex w-full items-start gap-[16px]">
                      <span
                        className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] ${
                          isFeatured
                            ? 'bg-white text-[#da6828]'
                            : 'bg-[#f8f4ee] text-[#1e3a4c]'
                        }`}
                      >
                        <Icon
                          className="h-[24px] w-[24px]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>

                      <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
                        <div className="flex w-full flex-wrap items-center gap-x-[10px] gap-y-[6px]">
                          <h3 className="brisa-why-h3 text-[#1e3a4c]">
                            {card.title}
                          </h3>
                          {card.badge && (
                            <span className="inline-flex items-center gap-[6px] rounded-full bg-[#fcddc7] py-[4px] pl-[8px] pr-[10px] text-[12px] font-semibold leading-none tracking-[0.02em] text-[#da6828]">
                              <Flame
                                className="h-[12px] w-[12px] shrink-0 text-[#da6828]"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              {card.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[14px] leading-[1.48] text-[#4b5563]">
                          {card.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full transition-all duration-200 group-hover:translate-x-0.5 ${
                          isFeatured
                            ? 'bg-[#da6828] text-white'
                            : 'bg-[#f8f4ee] text-[#1e3a4c] group-hover:bg-[#1e3a4c] group-hover:text-white'
                        }`}
                      >
                        <ChevronRight
                          className="h-[20px] w-[20px]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    {/* Divider + Tags Row (.framer-n7guqq) */}
                    <div
                      className={`flex w-full flex-wrap items-center gap-x-[16px] gap-y-[8px] border-t pt-[16px] ${
                        isFeatured
                          ? 'border-[#da6828]/20'
                          : 'border-[#243d4b1f]'
                      }`}
                    >
                      {card.bullets.map((bullet) => (
                        <span
                          key={bullet}
                          className="inline-flex items-center gap-[6px] whitespace-nowrap"
                        >
                          <Check
                            className="h-[16px] w-[16px] shrink-0 text-[#da6828]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] font-normal leading-[1.5] text-[#6b7280]">
                            {bullet}
                          </span>
                        </span>
                      ))}
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Full-width Navy Commercial Companion Bar (.framer-Gow1u) */}
          <Reveal delayMs={100}>
            <a
              href="#book"
              onClick={() => onSelectService?.('Septic Pumping')}
              className="group flex w-full items-center gap-[16px] rounded-[20px] bg-[#1e3a4c] px-[20px] py-[20px] no-underline transition-colors duration-200 hover:bg-[#132836] tablet:gap-[20px] tablet:px-[28px] tablet:py-[24px]"
            >
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#ffffff29] text-white">
                <Building2
                  className="h-[22px] w-[22px]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>

              <span
                className="hidden h-[48px] w-px shrink-0 bg-[#ffffff29] tablet:block"
                aria-hidden="true"
              />

              <div className="flex min-w-0 flex-1 flex-col items-start gap-[4px]">
                <h3 className="brisa-why-h3 text-white">
                  Commercial &amp; Cabin Rentals
                </h3>
                <p className="text-[14px] leading-[1.45] text-[#ffffffb8]">
                  Scheduled pumping &amp; well service for rental portfolios,
                  campgrounds, and small businesses.
                </p>
              </div>

              <span
                aria-hidden="true"
                className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white text-[#1e3a4c] transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <ChevronRight
                  className="h-[20px] w-[20px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
