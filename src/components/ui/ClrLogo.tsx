import { cn } from '../../lib/cn';

interface ClrLogoProps {
  /** 'dark' for bright Hero sky, 'gold' for dark obsidian surfaces, 'monumental' for Footer */
  tone?: 'dark' | 'gold' | 'monumental';
  className?: string;
}

export function ClrLogo({ tone = 'gold', className }: ClrLogoProps) {
  if (tone === 'monumental') {
    return (
      <svg
        viewBox="0 0 600 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="CLR Energia Solar"
        className={cn('block h-auto w-full select-none', className)}
      >
        {/* Architectural Chamfered Emblem */}
        <path
          d="M28 16H104L118 30V102L104 116H28L14 102V30L28 16Z"
          fill="#0E100E"
        />
        <path
          d="M32 24H100L110 34V98L100 108H32L22 98V34L32 24Z"
          stroke="#F5F2EB"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <line
          x1="36"
          y1="40"
          x2="96"
          y2="40"
          stroke="#E5B83B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text
          x="66"
          y="78"
          textAnchor="middle"
          fill="#F5F2EB"
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="34"
          fontWeight="700"
          letterSpacing="-1.2"
        >
          CLR
        </text>
        <rect x="44" y="88" width="44" height="4" rx="2" fill="#E5B83B" />

        {/* Monumental Space Grotesk Wordmark */}
        <text
          x="146"
          y="74"
          fill="#0E100E"
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="64"
          fontWeight="700"
          letterSpacing="-2.4"
        >
          CLR
        </text>
        <line
          x1="280"
          y1="26"
          x2="280"
          y2="106"
          stroke="#0E100E"
          strokeOpacity="0.24"
          strokeWidth="2.5"
        />
        <text
          x="304"
          y="58"
          fill="#0E100E"
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="30"
          fontWeight="700"
          letterSpacing="5.5"
        >
          ENERGIA
        </text>
        <text
          x="304"
          y="96"
          fill="#0E100E"
          fillOpacity="0.82"
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="30"
          fontWeight="600"
          letterSpacing="8.5"
        >
          SOLAR
        </text>
      </svg>
    );
  }

  const isGold = tone === 'gold';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 select-none',
        className
      )}
    >
      {/* Crisp Architectural Geometric CLR Emblem */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[30px] w-[30px] shrink-0 sm:h-[32px] sm:w-[32px]"
      >
        <defs>
          <linearGradient
            id={`clr-mark-${tone}`}
            x1="4"
            y1="4"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FCE08B" />
            <stop offset="52%" stopColor="#E5B83B" />
            <stop offset="100%" stopColor="#B88616" />
          </linearGradient>
        </defs>
        <path
          d="M9 3H31L37 9V31L31 37H9L3 31V9L9 3Z"
          fill={isGold ? '#0B0C0B' : '#0E100E'}
          stroke={isGold ? `url(#clr-mark-${tone})` : '#0E100E'}
          strokeWidth="2"
        />
        <line
          x1="10.5"
          y1="11.5"
          x2="29.5"
          y2="11.5"
          stroke={isGold ? `url(#clr-mark-${tone})` : '#E5B83B'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <text
          x="20"
          y="25"
          textAnchor="middle"
          fill={isGold ? `url(#clr-mark-${tone})` : '#F5F2EB'}
          fontFamily="'Space Grotesk', system-ui, -apple-system, sans-serif"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="-0.4"
        >
          CLR
        </text>
        <rect
          x="13"
          y="29"
          width="14"
          height="1.8"
          rx="0.9"
          fill={isGold ? `url(#clr-mark-${tone})` : '#E5B83B'}
        />
      </svg>

      {/* Space Grotesk Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[17px] font-bold tracking-[-0.04em] sm:text-[18px]',
            isGold ? 'text-[#F5F2EB]' : 'text-[#0E100E]'
          )}
        >
          CLR
        </span>
        <span
          className={cn(
            'mt-[1px] font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] sm:text-[9px]',
            isGold ? 'text-[#E5B83B]' : 'text-[#0E100E]/75'
          )}
        >
          Energia Solar
        </span>
      </span>
    </span>
  );
}
