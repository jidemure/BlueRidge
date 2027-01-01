import { ChevronRight } from 'lucide-react';

interface BookOnlinePillButtonProps {
  href?: string;
  label?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function BookOnlinePillButton({
  href = '#book',
  label = 'Book Online',
  onClick,
  variant = 'secondary',
  className = '',
}: BookOnlinePillButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <div className={`w-full shrink-0 tablet:w-auto ${className}`}>
      <a
        href={href}
        onClick={onClick}
        className={`group relative flex h-[52px] w-full cursor-pointer items-center justify-center overflow-clip rounded-full p-[6px] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 tablet:w-fit ${
          isPrimary
            ? 'border border-transparent bg-[#da6828] hover:bg-[#c55b1f] focus-visible:outline-[#da6828]'
            : 'border border-[#1e3a4c] bg-transparent focus-visible:outline-[#1e3a4c]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-[6px] left-[6px] flex h-[40px] w-[40px] shrink-0 items-center justify-end rounded-full pr-[10px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isPrimary
              ? 'bg-white group-hover:translate-x-[2px] group-focus-visible:translate-x-[2px]'
              : 'bg-[#1e3a4c] group-hover:w-[calc(100%-12px)] group-focus-visible:w-[calc(100%-12px)]'
          }`}
        >
          <ChevronRight
            className={`h-[20px] w-[20px] shrink-0 ${
              isPrimary ? 'text-[#1e3a4c]' : 'text-white'
            }`}
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>

        <span
          className={`relative z-1 flex h-[40px] w-full items-center justify-center pl-[58px] pr-[18px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] tablet:w-fit ${
            isPrimary
              ? ''
              : 'group-hover:pl-[20px] group-hover:pr-[56px] group-focus-visible:pl-[20px] group-focus-visible:pr-[56px]'
          }`}
        >
          <span
            className={`whitespace-pre font-sans text-[15px] font-semibold leading-none tracking-normal transition-colors duration-300 ${
              isPrimary
                ? 'text-white'
                : 'text-[#1e3a4c] group-hover:text-white group-focus-visible:text-white'
            }`}
          >
            {label}
          </span>
        </span>
      </a>
    </div>
  );
}
