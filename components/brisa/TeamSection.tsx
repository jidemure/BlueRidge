import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { TEAM_MEMBERS } from '@/lib/site-data';
import Reveal from './Reveal';

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative z-0 overflow-x-clip rounded-[20px] tablet:rounded-[28px] bg-bone px-5 py-10 tablet:px-10 tablet:py-14 desktop:px-14 desktop:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-10 desktop:flex-row desktop:items-start">
        {/* Sticky left heading + hiring card column (flex: 1, 456px at 1536px viewport) */}
        <div className="w-full min-w-0 desktop:flex-1 desktop:sticky desktop:top-28 desktop:self-start">
          <Reveal className="flex w-full flex-col items-start gap-4 tablet:gap-6">
            <div className="flex w-full flex-col items-start gap-4">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-ink">
                <span
                  className="h-[6px] w-[6px] shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                Our team
              </span>
              <h2
                id="team-heading"
                className="brisa-why-h2 w-full max-w-[720px] text-ink"
              >
                The people who show up at your door.
              </h2>
            </div>

            <p className="brisa-lead w-full max-w-[480px] text-sage text-pretty">
              Licensed local technicians trained for mountain bedrock wells and
              steep driveways.
            </p>

            {/* Join Card */}
            <div className="flex w-full flex-col items-start gap-4 rounded-[16px] border border-line-dark bg-surface p-4 tablet:gap-6 tablet:rounded-[20px] tablet:p-6">
              <div className="flex w-full flex-col items-start gap-3">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-ink">
                  <span
                    className="h-[6px] w-[6px] shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Join the team
                </span>
                <h3 className="w-full font-display text-[18px] font-bold leading-[1.3] text-ink tablet:text-[20px]">
                  Want to build a career in the Blue Ridge?
                </h3>
                <p className="w-full text-[16px] leading-[1.6] text-sage text-balance">
                  We’re hiring pump operators, well helpers and apprentices.
                  Paid training and steady year-round work.
                </p>
              </div>

              <a
                href="#book"
                className="group/cta relative inline-flex h-[52px] w-fit items-center justify-center rounded-full bg-accent p-[6px] text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
              >
                <span
                  className="absolute left-[6px] top-[6px] z-1 flex h-[40px] w-[40px] items-center justify-center rounded-full bg-surface text-ink transition-transform duration-200 group-hover/cta:translate-x-[2px]"
                  aria-hidden="true"
                >
                  <ChevronRight className="h-5 w-5" />
                </span>
                <span className="flex h-[40px] items-center justify-center whitespace-nowrap pl-[52px] pr-[18px] text-[15px] font-semibold leading-none">
                  Open roles
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right columns / 3x3 team grid (flex: 2, 913px at 1536px viewport) */}
        <div className="w-full min-w-0 desktop:flex-[2]">
          <div className="flex flex-row gap-3 overflow-x-auto pb-1 snap-x snap-mandatory tablet:grid tablet:grid-cols-3 tablet:gap-4 tablet:overflow-visible tablet:pb-0">
            {TEAM_MEMBERS.map((member, index) => (
              <Reveal
                key={member.name}
                delayMs={(index % 3) * 60}
                className="w-[260px] shrink-0 snap-start tablet:w-full"
              >
                <article className="group relative flex h-[400px] w-full flex-col justify-end overflow-hidden rounded-[20px] bg-pine p-3 tablet:h-[420px]">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    loading="eager"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 809px) 260px, (max-width: 1199px) 30vw, 310px"
                    className="object-cover object-top photo-zoom"
                  />

                  {/* Frosted glass bottom overlay matching Brisa card Info */}
                  <div className="relative z-2 flex w-full flex-col items-start gap-2 rounded-[14px] bg-white/75 p-3 backdrop-blur-[16px]">
                    <div className="flex w-full flex-col items-start gap-[2px]">
                      <h3 className="w-full font-display text-[18px] font-bold leading-[1.3] text-ink tablet:text-[20px]">
                        {member.name}
                      </h3>
                      <p className="flex w-full flex-wrap items-center gap-[6px] text-[13px] font-medium leading-[1.5] text-ink/75">
                        <span>{member.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{member.tenure}</span>
                      </p>
                    </div>

                    <div
                      className="h-px w-full bg-line-dark"
                      aria-hidden="true"
                    />

                    <div className="flex w-full flex-wrap items-center gap-2">
                      {member.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center rounded-full bg-white/75 px-3 py-1 text-[13px] font-medium leading-[1.5] text-ink/80"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
