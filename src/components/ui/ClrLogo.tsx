import { cn } from '../../lib/cn';

interface ClrLogoProps {
  /** 'dark' for bright Hero sky, 'gold' for dark obsidian navbar, 'monumental' for Footer */
  tone?: 'dark' | 'gold' | 'monumental';
  className?: string;
}

export function ClrLogo({ tone = 'gold', className }: ClrLogoProps) {
  if (tone === 'gold') {
    return (
      <img
        src="/images/logo-clr-light.webp"
        alt="CLR Energia Solar"
        className={cn(
          'block h-[28px] w-auto select-none object-contain sm:h-[31px]',
          className
        )}
      />
    );
  }

  if (tone === 'monumental') {
    return (
      <img
        src="/images/logo-clr.webp"
        alt="CLR Energia Solar"
        className={cn(
          'block h-auto w-full select-none object-contain',
          className
        )}
      />
    );
  }

  return (
    <img
      src="/images/logo-clr.webp"
      alt="CLR Energia Solar"
      className={cn(
        'block h-[28px] w-auto select-none object-contain sm:h-[31px]',
        className
      )}
    />
  );
}
