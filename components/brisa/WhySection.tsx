import Image from 'next/image';
import { Award, Clock, ShieldCheck } from 'lucide-react';
import BrandMarquee from './BrandMarquee';
import Reveal from './Reveal';

const AVATAR_STRIP = [
  {
    src: '/images/tech-lead-v2.jpg',
    alt: 'Field supervisor portrait',
    positionClass: 'left-0 z-3',
  },
  {
    src: '/images/tech-female-v2.jpg',
    alt: 'Inspection specialist portrait',
    positionClass: 'left-[28px] z-2',
  },
  {
    src: '/images/tech-driller-v2.jpg',
    alt: 'Well technician portrait',
    positionClass: 'left-[56px] z-1',
  },
];

export default function WhySection() {
  return (
    <section
      id="about"
      className="relative z-0 px-[20px] py-[40px] rounded-[20px] bg-[#f8f4ee] tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] tablet:gap-[40px]">
        <Reveal>
          <div className="flex flex-col gap-[16px]">
            <span className="inline-flex items-center gap-[8px] text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                aria-hidden="true"
              />
              Why Blue Ridge
            </span>
            <h2 className="brisa-why-h2 max-w-[640px]">
              Why Western NC homeowners choose us.
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-[16px] desktop:flex-row desktop:items-stretch">
          {/* Left column: 2 stacked light stat cards */}
          <div className="grid grid-cols-1 gap-[16px] tablet:grid-cols-2 desktop:min-w-0 desktop:flex-1 desktop:grid-cols-1 desktop:grid-rows-2">
            <Reveal delayMs={40} className="flex h-full flex-col">
              <article className="flex min-h-[240px] flex-1 flex-col justify-between gap-[28px] rounded-[20px] border border-[#243d4b1f] bg-white p-[28px]">
                <div className="flex h-[52px] w-full items-center gap-[20px]">
                  <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-[#f8f4ee] text-[#da6828]">
                    <Clock
                      className="h-[26px] w-[26px]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#6b7280]">
                    Response
                  </span>
                </div>

                <div className="flex flex-col gap-[12px]">
                  <p className="brisa-stat-value text-[#1e3a4c] tabular-nums">
                    Same-week
                  </p>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="brisa-why-h3 text-[#1e3a4c]">
                      Fast local dispatch
                    </h3>
                    <p className="text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                      Routine pump-outs and urgent calls across WNC.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={90} className="flex h-full flex-col">
              <article className="flex min-h-[240px] flex-1 flex-col justify-between gap-[28px] rounded-[20px] border border-[#243d4b1f] bg-white p-[28px]">
                <div className="flex h-[52px] w-full items-center gap-[20px]">
                  <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-[#f8f4ee] text-[#da6828]">
                    <ShieldCheck
                      className="h-[26px] w-[26px]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#6b7280]">
                    Pricing
                  </span>
                </div>

                <div className="flex flex-col gap-[12px]">
                  <p className="brisa-stat-value text-[#1e3a4c] tabular-nums">
                    Flat-rate
                  </p>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="brisa-why-h3 text-[#1e3a4c]">
                      Upfront quote first
                    </h3>
                    <p className="text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                      Written options approved before work begins.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Center column: Crew photo card */}
          <Reveal delayMs={120} className="w-full desktop:min-w-0 desktop:flex-[1.2]">
            <article className="group relative aspect-[1.16667/1] w-full overflow-hidden rounded-[16px] bg-[#1e3a4c] tablet:aspect-auto tablet:h-[440px] tablet:rounded-[20px] desktop:h-full desktop:min-h-[510px]">
              <Image
                src="/images/local-crew.jpg"
                alt="Blue Ridge Septic & Well three-person crew standing in front of a white service truck"
                fill
                loading="eager"
                referrerPolicy="no-referrer"
                sizes="(max-width: 809px) 100vw, (max-width: 1199px) 92vw, 540px"
                className="photo-zoom object-cover object-top"
              />
              <span className="absolute bottom-4 left-4 z-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
                Blue Ridge Crew &middot; Asheville, NC
              </span>
            </article>
          </Reveal>

          {/* Right column: Orange stat card + Navy avatars stat card */}
          <div className="grid grid-cols-1 gap-[16px] tablet:grid-cols-2 desktop:min-w-0 desktop:flex-1 desktop:grid-cols-1 desktop:grid-rows-2">
            <Reveal delayMs={150} className="flex h-full flex-col">
              <article className="flex min-h-[240px] flex-1 flex-col justify-between gap-[28px] rounded-[20px] border border-[#da6828] bg-[#da6828] p-[28px]">
                <div className="flex h-[52px] w-full items-center gap-[20px]">
                  <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-[#ffffff29] text-white">
                    <Award
                      className="h-[26px] w-[26px]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#ffffffb8]">
                    Experience
                  </span>
                </div>

                <div className="flex flex-col gap-[12px]">
                  <p className="brisa-stat-value text-white tabular-nums">
                    Local
                  </p>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="brisa-why-h3 text-white">
                      Family-run in WNC
                    </h3>
                    <p className="text-[13px] font-medium leading-[1.5] text-[#ffffffb8]">
                      Serving Western NC mountain homes &amp; cabins.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={200} className="flex h-full flex-col">
              <article className="flex min-h-[240px] flex-1 flex-col justify-between gap-[28px] rounded-[20px] border border-[#1e3a4c] bg-[#1e3a4c] p-[28px]">
                <div className="flex h-[52px] w-full items-center gap-[20px]">
                  <div className="relative h-[52px] w-[96px] shrink-0">
                    {AVATAR_STRIP.map((avatar) => (
                      <span
                        key={avatar.src}
                        className={`absolute top-[6px] h-[40px] w-[40px] overflow-hidden rounded-full border-2 border-white ${avatar.positionClass}`}
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.alt}
                          fill
                          loading="eager"
                          referrerPolicy="no-referrer"
                          sizes="40px"
                          className="object-cover object-top"
                        />
                      </span>
                    ))}
                  </div>
                  <span className="text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#ffffffb8]">
                    Local coverage
                  </span>
                </div>

                <div className="flex flex-col gap-[12px]">
                  <p className="brisa-stat-value text-white tabular-nums">
                    6 counties
                  </p>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="brisa-why-h3 text-white">
                      Trusted by neighbors
                    </h3>
                    <p className="text-[13px] font-medium leading-[1.5] text-[#ffffffb8]">
                      Buncombe, Henderson, Haywood, Transylvania, Madison &amp;
                      Jackson.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        <BrandMarquee />
      </div>
    </section>
  );
}
