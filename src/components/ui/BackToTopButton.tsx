import { useEffect, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { cn } from '../../lib/cn';

interface BackToTopButtonProps {
  onScrollTop: () => void;
}

/**
 * Tactile soft-3D domed circular back-to-top button in glacial silver (#CCDADB) & midnight navy (#010232).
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
        'group fixed right-4 bottom-4 z-50 flex h-9 w-9 items-center justify-center rounded-full text-[#010232] outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:right-6 sm:bottom-6 sm:h-10 sm:w-10',
        'border border-white/75',
        'shadow-[0_12px_26px_-6px_rgba(1,2,50,0.48),0_4px_12px_-2px_rgba(1,2,50,0.35),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-3px_6px_rgba(1,2,50,0.22)]',
        'hover:-translate-y-0.5 hover:scale-[1.06] hover:shadow-[0_16px_30px_-6px_rgba(1,2,50,0.58),0_6px_14px_-2px_rgba(1,2,50,0.45),inset_0_2px_2.5px_rgba(255,255,255,0.95),inset_0_-3px_6px_rgba(1,2,50,0.22)]',
        'active:translate-y-[1px] active:scale-[0.94]',
        'focus-visible:ring-2 focus-visible:ring-[#CCDADB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#010232]',
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      )}
      style={{
        background:
          'radial-gradient(125% 125% at 32% 24%, #F2F7F7 0%, #CCDADB 52%, #A6BCBE 86%, #7F979A 100%)',
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-full border border-white/65"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 52%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, transparent 52%)',
        }}
      />

      <ArrowUp
        weight="bold"
        className="relative z-10 h-4 w-4 text-[#010232] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
