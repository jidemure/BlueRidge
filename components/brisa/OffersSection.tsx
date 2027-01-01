'use client';

import Image from 'next/image';
import { Calendar } from 'lucide-react';
import { SEASONAL_OFFERS } from '@/lib/site-data';

interface OffersSectionProps {
  onSelectOffer?: (offerLabel: string, bookingValue: string) => void;
}

const OFFER_TAG_LABELS: Record<string, string> = {
  'pump-out': 'Routine service',
  'pump-check': 'Diagnostic visit',
  'site-eval': 'New builds & cabins',
};

const OFFER_BOOKING_LABELS: Record<string, string> = {
  'pump-out': 'Routine septic pump-out',
  'pump-check': 'Well & pump diagnostic check',
  'site-eval': 'New lot & site review',
};

export default function OffersSection({ onSelectOffer }: OffersSectionProps) {
  return (
    <section
      id="offers"
      aria-labelledby="offers-heading"
      className="relative z-0 overflow-clip rounded-[20px] bg-[#f3f1ea] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-[28px] tablet:gap-[40px]">
        <div className="flex w-full flex-col items-center gap-[16px]">
          <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
            <span
              className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
              aria-hidden="true"
            />
            Offers
          </span>
          <h2
            id="offers-heading"
            className="brisa-why-h2 text-center text-balance text-[#1e3a4c]"
          >
            Clear service options.
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-[16px] tablet:grid-cols-2 desktop:grid-cols-3">
          {SEASONAL_OFFERS.map((offer) => {
            const tagLabel = OFFER_TAG_LABELS[offer.id] ?? offer.tag;
            const bookingLabel =
              OFFER_BOOKING_LABELS[offer.id] ?? 'New lot & site review';

            return (
              <article
                key={offer.id}
                className={`group flex h-full min-h-0 w-full flex-col items-start gap-[20px] overflow-clip rounded-[20px] border p-[24px] desktop:min-h-[600px] ${
                  offer.featured
                    ? 'border-[#da6828] bg-[#fdebdf] tablet:col-span-2 desktop:col-span-1'
                    : 'border-[#243d4b1f] bg-white'
                }`}
              >
                <div className="relative h-[200px] w-full shrink-0 overflow-clip rounded-[14px] bg-[#14201a]">
                  <Image
                    src={offer.image}
                    alt={offer.alt}
                    fill
                    loading="eager"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 809px) 100vw, (max-width: 1199px) 90vw, 480px"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {offer.featured && (
                    <span className="absolute top-[14px] left-[14px] z-[1] inline-flex items-center rounded-full bg-white px-[14px] py-[6px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#da6828]">
                      Popular option
                    </span>
                  )}
                </div>

                <div className="flex w-full flex-1 flex-col items-start justify-between gap-[16px]">
                  <div className="flex w-full flex-col items-start gap-[12px]">
                    <span className="inline-flex items-center gap-[6px] font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
                      <Calendar
                        className="h-[16px] w-[16px] shrink-0 text-[#1e3a4c]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{tagLabel}</span>
                    </span>

                    <h3 className="brisa-step-h3 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
                      {offer.title}
                    </h3>

                    <p className="brisa-offer-price font-display font-bold tracking-[-0.02em] text-[#da6828]">
                      {offer.priceDisplay}
                    </p>

                    <p className="w-full font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
                      {offer.note}
                    </p>
                  </div>

                  <div className="flex w-full flex-col items-center pt-[16px]">
                    <a
                      href="#book"
                      onClick={() =>
                        onSelectOffer?.(bookingLabel, offer.bookingValue)
                      }
                      className={`flex h-[52px] w-full items-center justify-center rounded-full px-[18px] font-sans text-[15px] font-semibold leading-none no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#da6828] ${
                        offer.featured
                          ? 'bg-[#da6828] text-white hover:bg-[#c55b1f]'
                          : 'border border-[#da6828] bg-transparent text-[#da6828] hover:bg-[#da6828]/5'
                      }`}
                    >
                      {offer.cta}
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
