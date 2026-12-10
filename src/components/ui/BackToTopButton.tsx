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
        'group fixed right-4 bottom-4 z-50 flex h-9 w-9 items-center justify-center rounded-full text-[#111311] outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:right-6 sm:bottom-6 sm:h-10 sm:w-10',
        'border border-[#F2CE00]/85',
        'shadow-[0_12px_22px_-6px_rgba(196,155,0,0.36),0_3px_8px_-2px_rgba(17,19,17,0.18),inset_0_1.5px_2px_rgba(255,255,255,0.75),inset_0_-3px_6px_rgba(138,104,0,0.34)]',
        'hover:-translate-y-0.5 hover:scale-[1.06] hover:shadow-[0_16px_26px_-6px_rgba(196,155,0,0.42),0_5px_10px_-2px_rgba(17,19,17,0.2),inset_0_2px_2.5px_rgba(255,255,255,0.82),inset_0_-3px_6px_rgba(138,104,0,0.32)]',
        'active:translate-y-[1px] active:scale-[0.94] active:shadow-[0_5px_12px_-4px_rgba(196,155,0,0.32),inset_0_2px_4px_rgba(138,104,0,0.38)]',
        'focus-visible:ring-2 focus-visible:ring-[#111311] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF7F2]',
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      )}
      style={{
        background:
          'radial-gradient(125% 125% at 32% 24%, #FFF08A 0%, #F2CE00 48%, #D9B000 84%, #B58B00 100%)',
      }}
    >
      {/* Subtle top glass dome specular rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-full border border-white/55"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 52%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, transparent 52%)',
        }}
      />

      <ArrowUp
        weight="bold"
        className="relative z-10 h-4 w-4 text-[#111311] drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
