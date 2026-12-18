import { cn } from '../../lib/cn';

interface EnergicoimbraLogoProps {
  /** 'dark' for bright Hero sky, 'gold' for dark midnight surfaces, 'monumental' for Footer */
  tone?: 'dark' | 'gold' | 'monumental';
  className?: string;
}

export function EnergicoimbraLogo({
  tone = 'gold',
  className,
}: EnergicoimbraLogoProps) {
  const isDarkInk = tone === 'dark' || tone === 'monumental';

  return (
    <span
      className={cn(
        'inline-flex items-center select-none',
        tone === 'monumental' ? 'gap-3.5 sm:gap-5' : 'gap-2.5',
        className
      )}
    >
      {/* Crisp Architectural EC Monogram */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn(
          'shrink-0',
          tone === 'monumental'
            ? 'h-12 w-12 sm:h-18 sm:w-18'
            : 'h-7 w-7 sm:h-8 sm:w-8'
        )}
      >
        <defs>
          <linearGradient
            id={`ec-ice-${tone}`}
            x1="8"
            y1="6"
            x2="56"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#EFF6F6" />
            <stop offset="48%" stopColor="#CCDADB" />
            <stop offset="100%" stopColor="#8FA5A8" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="13"
          fill={isDarkInk ? '#010232' : '#05073E'}
          stroke={isDarkInk ? '#010232' : `url(#ec-ice-${tone})`}
          strokeWidth="3.2"
        />
        <rect
          x="14"
          y="13"
          width="36"
          height="3.2"
          rx="1.6"
          fill={`url(#ec-ice-${tone})`}
        />
        <text
          x="32"
          y="42"
          textAnchor="middle"
          fill={isDarkInk ? '#F4F8F8' : `url(#ec-ice-${tone})`}
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="-1"
        >
          EC
        </text>
        <rect
          x="20"
          y="48.5"
          width="24"
          height="2.6"
          rx="1.3"
          fill={`url(#ec-ice-${tone})`}
        />
      </svg>

      {/* Bold Space Grotesk Wordmark */}
      <span className="flex flex-col leading-none text-left">
        <span
          className={cn(
            'font-display font-bold uppercase tracking-[-0.035em]',
            tone === 'monumental'
              ? 'text-2xl sm:text-5xl lg:text-6xl'
              : 'text-[15.5px] sm:text-[17.5px]',
            isDarkInk
              ? 'text-[#010232]'
              : 'bg-gradient-to-r from-[#EFF6F6] via-[#CCDADB] to-[#9AB0B3] bg-clip-text text-transparent'
          )}
        >
          ENERGICOIMBRA
        </span>
        <span
          className={cn(
            'font-mono font-semibold uppercase tracking-[0.2em]',
            tone === 'monumental'
              ? 'mt-1 text-[8.5px] sm:mt-1.5 sm:text-[11px]'
              : 'mt-[2px] text-[7px] sm:text-[7.5px]',
            isDarkInk ? 'text-[#010232]/75' : 'text-[#CCDADB]/80'
          )}
        >
          Solar · Elétrica · Climatização
        </span>
      </span>
    </span>
  );
}
