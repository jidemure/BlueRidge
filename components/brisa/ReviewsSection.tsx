import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '@/lib/site-data';
import { GoogleMark } from './BrandVectors';
import BookOnlinePillButton from './BookOnlinePillButton';
import Reveal from './Reveal';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative z-0 overflow-clip rounded-[20px] bg-[#f8f4ee] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[28px] tablet:gap-[40px]">
        <Reveal className="flex w-full max-w-[720px] flex-col items-center">
          <div className="flex w-full flex-col items-center gap-[16px] text-center">
            <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Reviews
            </span>
            <h2 className="brisa-why-h2 text-center">
              Trusted by homeowners across Western NC.
            </h2>
          </div>
        </Reveal>

        <div className="flex w-full flex-row items-start gap-[12px] overflow-x-auto pb-1 tablet:grid tablet:grid-cols-2 tablet:items-stretch tablet:gap-[16px] tablet:overflow-visible tablet:pb-0 desktop:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, index) => (
            <Reveal
              key={review.initials}
              delayMs={(index % 3) * 60}
              className="w-[290px] shrink-0 tablet:flex tablet:h-full tablet:w-auto tablet:shrink"
            >
              <article className="flex h-full w-full flex-col items-start gap-[14px] rounded-[20px] border border-[#243d4b1f] bg-white p-[24px]">
                <div className="flex w-full items-center gap-[12px]">
                  <span
                    className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#d7dfd8] font-sans text-[15px] font-semibold leading-none text-[#1e3a4c]"
                    aria-hidden="true"
                  >
                    {review.initials}
                  </span>

                  <div className="flex min-w-0 flex-1 flex-col items-start gap-[2px]">
                    <p className="font-sans text-[15px] font-semibold leading-[1.2] text-[#1e3a4c]">
                      {review.name}
                    </p>
                    <p className="flex flex-col font-sans text-[13px] font-medium leading-[1.5] text-[#6b7280] tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-[6px]">
                      <span>{review.location}</span>
                      <span className="hidden tablet:inline" aria-hidden="true">
                        &middot;
                      </span>
                      <span>{review.dateLabel}</span>
                    </p>
                  </div>

                  <GoogleMark className="h-[20px] w-[20px] shrink-0" />
                </div>

                <div
                  className="flex items-center gap-[2px]"
                  aria-label="5 star layout preview"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-[18px] w-[18px] fill-[#d98b50] text-[#d98b50]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="font-sans text-[16px] font-normal leading-[1.6] text-[#1e3a4c] text-balance">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal
          delayMs={100}
          className="flex w-full justify-center tablet:w-auto"
        >
          <BookOnlinePillButton
            href="#book"
            label="Read Google reviews"
            variant="secondary"
          />
        </Reveal>
      </div>
    </section>
  );
}
