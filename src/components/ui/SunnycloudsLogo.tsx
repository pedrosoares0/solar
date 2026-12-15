import { cn } from '../../lib/cn';

interface SunnycloudsLogoProps {
  tone?: 'dark' | 'light' | 'monumental';
  className?: string;
}

/**
 * Architectural SC monogram + Space Grotesk wordmark for Sunnyclouds Energias Renováveis.
 * - `dark`: dark navy wordmark over bright sky / white surfaces
 * - `light`: crisp white wordmark over dark navy surfaces
 * - `monumental`: large architectural lockup for the sky footer banner
 */
export function SunnycloudsLogo({
  tone = 'dark',
  className,
}: SunnycloudsLogoProps) {
  if (tone === 'monumental') {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center select-none text-[#0A1628]',
          className
        )}
      >
        <div className="flex items-center gap-3.5 sm:gap-5">
          {/* Crisp Architectural SC Monogram */}
          <svg
            viewBox="0 0 56 56"
            className="h-11 w-11 shrink-0 sm:h-16 sm:w-16"
            aria-hidden="true"
          >
            <rect width="56" height="56" rx="12" fill="#0A1628" />
            <rect x="9" y="10" width="38" height="4" rx="2" fill="#F2B705" />
            <text
              x="28"
              y="39"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontSize="23"
              fontWeight="700"
              letterSpacing="-1.2"
            >
              SC
            </text>
            <rect x="9" y="45" width="15" height="2.5" rx="1.25" fill="#F2B705" />
          </svg>

          <div className="flex flex-col items-start text-left">
            <span className="font-display text-[1.85rem] font-bold leading-none tracking-[-0.045em] text-[#0A1628] sm:text-[3.25rem]">
              SUNNYCLOUDS
            </span>
            <span className="mt-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.26em] text-[#0A1628]/80 sm:mt-1.5 sm:text-[12px]">
              ENERGIAS RENOVÁVEIS
            </span>
          </div>
        </div>
      </div>
    );
  }

  const isLight = tone === 'light';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 select-none',
        className
      )}
    >
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="9"
          fill={isLight ? '#142947' : '#0A1628'}
        />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="8.25"
          fill="none"
          stroke="#F2B705"
          strokeOpacity={isLight ? '0.55' : '0.35'}
          strokeWidth="1.25"
        />
        <rect x="7" y="7.5" width="26" height="3" rx="1.5" fill="#F2B705" />
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Space Grotesk', system-ui, sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="-0.8"
        >
          SC
        </text>
        <rect x="7" y="32" width="11" height="2" rx="1" fill="#F2B705" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[15px] font-bold tracking-[-0.03em] sm:text-[16px]',
            isLight ? 'text-white' : 'text-[#0A1628]'
          )}
        >
          SUNNYCLOUDS
        </span>
        <span
          className={cn(
            'mt-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.2em]',
            isLight ? 'text-[#F2B705]' : 'text-[#0A1628]/75'
          )}
        >
          Energias Renováveis
        </span>
      </div>
    </div>
  );
}
