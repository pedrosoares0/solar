import { cn } from '../../lib/cn';

interface SunnycloudsLogoProps {
  tone?: 'dark' | 'light' | 'monumental';
  className?: string;
}

/**
 * Official Sunnyclouds Energias Renováveis horizontal logo.
 * Rendered directly as full-color transparent WebP to preserve the sun/bolt/cloud icon and wordmark.
 */
export function SunnycloudsLogo({
  tone = 'dark',
  className,
}: SunnycloudsLogoProps) {
  if (tone === 'monumental') {
    return (
      <img
        src="/images/logo-sunnyclouds.webp"
        alt="Sunnyclouds Energias Renováveis"
        className={cn(
          'block h-auto w-full select-none object-contain',
          className
        )}
      />
    );
  }

  return (
    <img
      src="/images/logo-sunnyclouds.webp"
      alt="Sunnyclouds Energias Renováveis"
      className={cn(
        'block h-[30px] w-auto select-none object-contain sm:h-[34px]',
        className
      )}
    />
  );
}
