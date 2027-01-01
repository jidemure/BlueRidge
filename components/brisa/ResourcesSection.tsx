import Image from 'next/image';
import { RESOURCE_GUIDES } from '@/lib/site-data';
import BookOnlinePillButton from './BookOnlinePillButton';

const CATEGORY_LABELS: Record<string, string> = {
  'SEPTIC CARE': 'Septic care',
  'HOMEOWNER GUIDE': 'Homeowner guide',
  'WELL WATER': 'Well water',
};

function formatCategoryLabel(raw: string): string {
  if (CATEGORY_LABELS[raw]) return CATEGORY_LABELS[raw];
  const lower = raw.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export default function ResourcesSection() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="relative z-0 overflow-clip rounded-[20px] bg-[#f8f4ee] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px]">
        <div className="flex w-full flex-col items-start gap-[28px] tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex w-full flex-col items-start gap-[16px] tablet:w-[1px] tablet:flex-1 desktop:w-[720px] desktop:flex-none">
            <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Resources
            </span>
            <h2
              id="resources-heading"
              className="brisa-why-h2 w-full text-balance text-[#1e3a4c]"
            >
              Homeowner guides from our crew.
            </h2>
          </div>

          <BookOnlinePillButton
            href="#faq"
            label="View all articles"
            variant="secondary"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-[28px] tablet:grid-cols-2 tablet:gap-x-[16px] tablet:gap-y-[32px] desktop:grid-cols-3 desktop:gap-[16px]">
          {RESOURCE_GUIDES.map((guide) => (
            <a
              key={guide.title}
              href={guide.href}
              className="group flex h-full w-full flex-col items-start gap-[20px] rounded-[20px] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a4c]"
            >
              <div className="relative aspect-[1.13333/1] w-full shrink-0 overflow-clip rounded-[14px] bg-[#14201a]">
                <Image
                  src={guide.image}
                  alt={guide.alt}
                  fill
                  loading="eager"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 480px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex w-full flex-col items-start gap-[12px]">
                <div className="flex w-full items-center gap-[12px]">
                  <span className="inline-flex shrink-0 items-center rounded-[6px] bg-white px-[8px] py-[4px] font-sans text-[13px] font-normal leading-[1.5] text-[#1e3a4c]">
                    {formatCategoryLabel(guide.category)}
                  </span>
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-[8px] font-sans text-[13px] font-normal leading-[1.5] text-[#6b7280]">
                    <span className="truncate">Blue Ridge guide</span>
                    <span className="shrink-0">{guide.readTime}</span>
                  </div>
                </div>

                <h3 className="brisa-step-h3 w-full text-balance font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] transition-colors group-hover:text-[#da6828] tablet:text-[20px]">
                  {guide.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
