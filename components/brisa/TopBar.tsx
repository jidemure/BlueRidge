import { SITE_INFO } from '@/lib/site-data';

export default function TopBar() {
  return (
    <div className="relative z-5 bg-pine text-bone text-[11px] sm:text-xs border-b border-line-light px-4 sm:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-bone whitespace-nowrap">
            <span
              className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse-mint shrink-0"
              aria-hidden="true"
            />
            24/7 Emergency Service
          </span>
          <span className="hidden md:inline text-bone-muted whitespace-nowrap">
            {SITE_INFO.hoursSummary}
          </span>
        </div>
        <a
          href="#book"
          className="text-bone/90 hover:text-bone transition-colors sm:whitespace-nowrap font-medium"
        >
          {SITE_INFO.bannerNote}
        </a>
      </div>
    </div>
  );
}
