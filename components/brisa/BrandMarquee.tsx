import { Award } from 'lucide-react';
import { EQUIPMENT_BRANDS } from '@/lib/site-data';

type BrandName = (typeof EQUIPMENT_BRANDS)[number]['name'];

function BrandWordmark({ name }: { name: BrandName }) {
  switch (name) {
    case 'Franklin Electric':
      return (
        <span className="flex h-[28px] flex-col items-center justify-center gap-[2px] whitespace-nowrap leading-none text-[#1e3a4c]">
          <span className="font-display text-[14px] font-extrabold uppercase leading-none tracking-[0.06em]">
            Franklin
          </span>
          <span className="font-sans text-[8px] font-semibold uppercase leading-none tracking-[0.26em] text-[#4b5563]">
            Electric
          </span>
        </span>
      );
    case 'Goulds Water':
      return (
        <span className="flex h-[28px] flex-col items-center justify-center gap-[2px] whitespace-nowrap leading-none text-[#1e3a4c]">
          <span className="font-display text-[15px] font-extrabold uppercase leading-none tracking-[0.1em]">
            Goulds
          </span>
          <span className="font-sans text-[8px] font-semibold uppercase leading-none tracking-[0.34em] text-[#4b5563]">
            Water
          </span>
        </span>
      );
    case 'Grundfos':
      return (
        <span className="flex h-[28px] flex-col items-center justify-center gap-[3px] whitespace-nowrap leading-none text-[#1e3a4c]">
          <span className="font-display text-[15px] font-extrabold uppercase leading-none tracking-[0.06em]">
            Grundfos
          </span>
          <span
            className="h-[2px] w-[76px] rounded-full bg-[#1e3a4c]/75"
            aria-hidden="true"
          />
        </span>
      );
    case 'Zoeller Pump':
      return (
        <span className="flex h-[28px] flex-col items-center justify-center gap-[2px] whitespace-nowrap leading-none text-[#1e3a4c]">
          <span className="font-display text-[15px] font-extrabold uppercase leading-none tracking-[0.04em]">
            Zoeller
          </span>
          <span className="font-sans text-[8px] font-semibold uppercase leading-none tracking-[0.36em] text-[#4b5563]">
            Pump
          </span>
        </span>
      );
    case 'Infiltrator':
      return (
        <span className="flex h-[28px] flex-col items-center justify-center gap-[3px] whitespace-nowrap leading-none text-[#1e3a4c]">
          <span className="font-display text-[13.5px] font-extrabold uppercase leading-none tracking-[0.09em]">
            Infiltrator
          </span>
          <span
            className="h-px w-[88px] bg-[#4b5563]/60"
            aria-hidden="true"
          />
        </span>
      );
    case 'Well-X-Trol':
      return (
        <span className="inline-flex h-[28px] items-center justify-center whitespace-nowrap font-display text-[14.5px] font-bold uppercase leading-none tracking-[0.04em] text-[#1e3a4c]">
          Well-
          <span className="mx-[1px] font-extrabold text-[#1e3a4c]">X</span>
          -Trol
        </span>
      );
    default:
      return (
        <span className="whitespace-nowrap font-display text-[14px] font-bold tracking-[-0.01em] text-[#1e3a4c]">
          {name}
        </span>
      );
  }
}

function BrandGroup({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 list-none flex-row items-center gap-[40px] p-0 pr-[40px] tablet:gap-[56px] tablet:pr-[56px]"
    >
      {EQUIPMENT_BRANDS.map((brand) => (
        <li
          key={brand.name}
          className="flex h-[44px] w-[124px] shrink-0 select-none items-center justify-center opacity-70 transition-opacity duration-200 hover:opacity-100"
        >
          <BrandWordmark name={brand.name} />
        </li>
      ))}
    </ul>
  );
}

export default function BrandMarquee() {
  return (
    <div className="w-full border-t border-[#243d4b1f] pt-[28px]">
      <div className="flex flex-col items-start gap-[16px] tablet:gap-[24px] desktop:flex-row desktop:items-center desktop:gap-[32px]">
        <div className="flex shrink-0 flex-row items-center gap-[10px]">
          <Award
            className="h-[26px] w-[26px] shrink-0 text-[#da6828]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="flex flex-col items-start gap-0">
            <h3 className="brisa-badge-h3 whitespace-pre font-display text-[18px] font-bold leading-[1.3] text-[#1e3a4c] tablet:text-[20px]">
              Licensed
            </h3>
            <p className="whitespace-pre font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
              NC &amp; Local
            </p>
          </div>
        </div>

        <span
          className="hidden h-[40px] w-px shrink-0 bg-[#243d4b1f] desktop:block"
          aria-hidden="true"
        />

        <p className="w-full font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563] desktop:w-[170px] desktop:shrink-0">
          We install and service all major brands
        </p>

        <div className="mask-fade-brands relative flex h-[44px] w-full min-w-0 flex-none items-center overflow-hidden desktop:w-auto desktop:flex-1">
          <div className="brand-marquee-track">
            <BrandGroup />
            <BrandGroup hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
