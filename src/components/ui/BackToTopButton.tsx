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
        'group fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full text-[#0F1412] outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:right-7 sm:bottom-7',
        'border border-[#B6CF38]/80',
        'shadow-[0_14px_26px_-8px_rgba(15,20,18,0.28),0_4px_10px_-2px_rgba(15,20,18,0.14),inset_0_2px_2.5px_rgba(255,255,255,0.78),inset_0_-4px_7px_rgba(42,60,8,0.28)]',
        'hover:-translate-y-0.5 hover:scale-[1.05] hover:shadow-[0_18px_30px_-8px_rgba(15,20,18,0.32),0_6px_12px_-2px_rgba(15,20,18,0.16),inset_0_2px_3px_rgba(255,255,255,0.88),inset_0_-4px_7px_rgba(42,60,8,0.25)]',
        'active:translate-y-[1px] active:scale-[0.94] active:shadow-[0_6px_14px_-4px_rgba(15,20,18,0.26),inset_0_2px_5px_rgba(42,60,8,0.32)]',
        'focus-visible:ring-2 focus-visible:ring-[#0F1412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF7F2]',
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      )}
      style={{
        background:
          'radial-gradient(125% 125% at 32% 24%, #EFFD9A 0%, #D9F056 46%, #B8D432 82%, #92AD1D 100%)',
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
        className="relative z-10 h-5 w-5 text-[#0F1412] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
