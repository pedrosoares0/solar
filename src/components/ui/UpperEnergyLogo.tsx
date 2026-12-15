import { cn } from '../../lib/cn';

interface UpperEnergyLogoProps {
  /** 'dark' for bright Hero sky, 'gold' for dark obsidian surfaces, 'monumental' for Footer */
  tone?: 'dark' | 'gold' | 'monumental';
  className?: string;
}

export function UpperEnergyLogo({
  tone = 'gold',
  className,
}: UpperEnergyLogoProps) {
  if (tone === 'gold') {
    return (
      <img
        src="/images/logo-upper.png"
        alt="W Upper Energy — Energia Solar & Geradores"
        className={cn(
          'block h-[27px] w-auto select-none object-contain sm:h-[30px]',
          className
        )}
      />
    );
  }

  const sizeClass =
    tone === 'monumental'
      ? 'w-full'
      : 'h-[27px] w-auto sm:h-[30px]';

  return (
    <span className={cn('relative inline-block select-none', tone === 'monumental' && 'block w-full', className)}>
      <img
        src="/images/logo-upper.png"
        alt="W Upper Energy — Energia Solar & Geradores"
        className={cn('block opacity-0 select-none', sizeClass)}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[#0E100E]"
        style={{
          maskImage: "url('/images/logo-upper.png')",
          WebkitMaskImage: "url('/images/logo-upper.png')",
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
    </span>
  );
}
