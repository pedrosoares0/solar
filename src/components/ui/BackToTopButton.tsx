import { useEffect, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { cn } from '../../lib/cn';

interface BackToTopButtonProps {
  onScrollTop: () => void;
}

/**
 * Tactile soft-3D domed circular back-to-top button.
 * Appears smoothly after scrolling past the hero and glides back to top via Lenis.
 */
export function BackToTopButton({ onScrollTop }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 520;
      setVisible((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onScrollTop}
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      className={cn(
        'group fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full text-white outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:right-7 sm:bottom-7',
        'border border-[#6B8B37]/65',
        'shadow-[0_14px_26px_-8px_rgba(16,32,14,0.44),0_4px_10px_-2px_rgba(16,32,14,0.24),inset_0_2px_2.5px_rgba(255,255,255,0.46),inset_0_-4px_8px_rgba(9,20,9,0.58)]',
        'hover:-translate-y-0.5 hover:scale-[1.05] hover:shadow-[0_18px_30px_-8px_rgba(16,32,14,0.48),0_6px_12px_-2px_rgba(16,32,14,0.26),inset_0_2px_3px_rgba(255,255,255,0.55),inset_0_-4px_8px_rgba(9,20,9,0.55)]',
        'active:translate-y-[1px] active:scale-[0.94] active:shadow-[0_6px_14px_-4px_rgba(16,32,14,0.4),inset_0_2px_5px_rgba(9,20,9,0.55)]',
        'focus-visible:ring-2 focus-visible:ring-[#D9F056] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF7F2]',
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      )}
      style={{
        background:
          'radial-gradient(125% 125% at 32% 24%, #7A9446 0%, #48692B 44%, #26441E 78%, #162B14 100%)',
      }}
    >
      {/* Subtle top glass dome specular rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-full border border-white/25"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 52%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, transparent 52%)',
        }}
      />

      <ArrowUp
        weight="bold"
        className="relative z-10 h-5 w-5 text-[#FCF7F2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
