import { cn } from '../../lib/cn';

interface EnergicoimbraLogoProps {
  /** 'dark' for Hero sky / light navbar, 'gold' alias, 'monumental' for Footer */
  tone?: 'dark' | 'gold' | 'monumental';
  className?: string;
}

export function EnergicoimbraLogo({
  tone = 'dark',
  className,
}: EnergicoimbraLogoProps) {
  if (tone === 'monumental') {
    return (
      <img
        src="/images/logo-energicoimbra.webp"
        alt="EnergiCoimbra — Energia Solar, Instalações Elétricas e Climatização"
        className={cn(
          'block h-auto w-full select-none object-contain',
          className
        )}
      />
    );
  }

  return (
    <img
      src="/images/logo-energicoimbra.webp"
      alt="EnergiCoimbra — Energia Solar, Instalações Elétricas e Climatização"
      className={cn(
        'block h-[30px] w-auto select-none object-contain sm:h-[34px]',
        className
      )}
    />
  );
}
