'use client';

import { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { SERVICE_TOWNS, SITE_INFO } from '@/lib/site-data';
import ServiceAreaMap from './ServiceAreaMap';

interface ServiceAreasSectionProps {
  googleMapsApiKey?: string;
}

export default function ServiceAreasSection({
  googleMapsApiKey = '',
}: ServiceAreasSectionProps) {
  const [activeTown, setActiveTown] = useState<string | null>(null);

  return (
    <section
      id="areas"
      aria-labelledby="service-areas-heading"
      className="relative z-0 overflow-clip rounded-[20px] bg-[#f8f4ee] px-[20px] py-[40px] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px] desktop:flex-row desktop:items-stretch desktop:gap-[56px]">
        {/* Left copy and towns list column */}
        <div className="flex w-full flex-col items-start justify-center gap-[28px] desktop:w-[1px] desktop:flex-1">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Service areas
            </span>

            <h2
              id="service-areas-heading"
              className="brisa-why-h2 w-full text-balance text-[#1e3a4c]"
            >
              Serving Western NC, from Asheville to Sylva.
            </h2>

            <p className="w-full max-w-[600px] font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-pretty">
              Local trucks stationed across six counties mean practical drive
              times and crews who know mountain terrain. Select a town to view
              it on the map.
            </p>
          </div>

          <ul className="m-0 grid w-full list-none grid-cols-2 gap-x-[24px] gap-y-0 p-0">
            {SERVICE_TOWNS.map((town) => {
              const isActive = activeTown === town;
              return (
                <li key={town}>
                  <button
                    type="button"
                    onClick={() => setActiveTown(isActive ? null : town)}
                    aria-pressed={isActive}
                    className={`group flex w-full cursor-pointer items-center gap-[10px] border-t border-[#243d4b1f] bg-transparent py-[12px] text-left font-sans text-[16px] font-normal leading-[1.6] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#da6828] ${
                      isActive
                        ? 'text-[#da6828]'
                        : 'text-[#1e3a4c] hover:text-[#da6828]'
                    }`}
                  >
                    <MapPin
                      className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                        isActive
                          ? 'text-[#da6828]'
                          : 'text-[#1e3a4c] group-hover:text-[#da6828]'
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 truncate">{town}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
            Just outside these towns? Call us. We often run nearby routes.
          </p>

          <a
            href={SITE_INFO.phoneHref}
            className="group inline-flex items-center gap-[14px] no-underline"
          >
            <span className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#d7dfd8] text-[#1e3a4c] transition-colors group-hover:bg-[#cbd5cd]">
              <Phone
                className="h-[22px] w-[22px]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <span className="flex flex-col items-start gap-[2px]">
              <span className="font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                Give us a call
              </span>
              <span className="brisa-step-h3 font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tabular-nums transition-colors group-hover:text-[#da6828] tablet:text-[20px]">
                {SITE_INFO.phoneDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* Right interactive Google Map column */}
        <div className="relative h-[380px] min-h-[380px] w-full overflow-clip rounded-[16px] bg-[#e8ece8] tablet:h-[460px] tablet:rounded-[24px] desktop:h-auto desktop:min-h-[560px] desktop:w-[1px] desktop:flex-1 desktop:self-stretch">
          <ServiceAreaMap
            apiKey={googleMapsApiKey}
            towns={SERVICE_TOWNS}
            activeTown={activeTown}
            onSelectTown={setActiveTown}
          />
        </div>
      </div>
    </section>
  );
}
