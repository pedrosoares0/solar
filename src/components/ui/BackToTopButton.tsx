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
        'group fixed right-4 bottom-4 z-50 flex h-9 w-9 items-center justify-center rounded-full text-[#0B0C0B] outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:right-6 sm:bottom-6 sm:h-10 sm:w-10',
        'border border-[#FCE08B]/70',
        'shadow-[0_12px_26px_-6px_rgba(229,184,59,0.44),0_4px_12px_-2px_rgba(0,0,0,0.45),inset_0_1.5px_2px_rgba(255,255,255,0.72),inset_0_-3px_6px_rgba(128,88,8,0.38)]',
        'hover:-translate-y-0.5 hover:scale-[1.06] hover:shadow-[0_16px_30px_-6px_rgba(229,184,59,0.54),0_6px_14px_-2px_rgba(0,0,0,0.55),inset_0_2px_2.5px_rgba(255,255,255,0.8),inset_0_-3px_6px_rgba(128,88,8,0.35)]',
        'active:translate-y-[1px] active:scale-[0.94]',
        'focus-visible:ring-2 focus-visible:ring-[#E5B83B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0B]',
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      )}
      style={{
        background:
          'radial-gradient(125% 125% at 32% 24%, #FCE08B 0%, #E5B83B 48%, #C69214 84%, #94680A 100%)',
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
        className="relative z-10 h-4 w-4 text-[#0B0C0B] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
