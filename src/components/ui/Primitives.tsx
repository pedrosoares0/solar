import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { cn } from '../../lib/cn';

export const SNAPPY_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.6, delay, ease: SNAPPY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** Keep true for sections containing position:sticky so no transform is ever applied to ancestors */
  preserveSticky?: boolean;
}

/**
 * Ultra-lightweight GPU-friendly section entrance reveal using a single IntersectionObserver.
 * Transitions to `transform: none` once visible to release GPU layers and preserve sticky descendants.
 */
export function SectionReveal({
  children,
  className,
  preserveSticky = false,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        visible
          ? 'opacity-100 translate-y-0'
          : preserveSticky
          ? 'opacity-0'
          : 'opacity-0 translate-y-7',
        className
      )}
      style={visible ? { transform: 'none' } : undefined}
    >
      {children}
    </div>
  );
}

interface PrimaryCtaProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'dark' | 'glass' | 'light' | 'solar';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/**
 * Tactile Soft-3D architectural CTA button with concentric rounded-rectangle geometry,
 * layered specular bevels, and crisp physical press response.
 */
export function PrimaryCta({
  label,
  href,
  onClick,
  variant = 'dark',
  size = 'md',
  className,
  type = 'button',
  disabled = false,
}: PrimaryCtaProps) {
  const styles = cn(
    'group inline-flex items-center justify-between gap-3 rounded-[11px] font-display font-semibold tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:translate-y-[1px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B83B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0B] disabled:opacity-60 disabled:pointer-events-none',
    size === 'sm' && 'pl-3.5 pr-1.5 py-1.5 text-[13.5px]',
    size === 'md' && 'pl-4 pr-1.5 py-1.5 text-[14.5px]',
    size === 'lg' && 'pl-5 pr-2 py-2 text-[15px]',
    variant === 'dark' &&
      'bg-[#131412] text-[#F5F2EB] border border-[#E5B83B]/30 shadow-[inset_0_1px_0_rgba(252,224,139,0.22),inset_0_-2px_0_rgba(0,0,0,0.6),0_12px_28px_-10px_rgba(0,0,0,0.65)] hover:border-[#E5B83B]/65 hover:bg-[#1A1C19]',
    variant === 'glass' &&
      'border border-white/20 bg-white/10 text-[#F5F2EB] backdrop-blur-xl hover:bg-white/15',
    variant === 'light' &&
      'border border-[#E5B83B]/30 bg-[#F5F2EB] text-[#0B0C0B] hover:bg-white',
    variant === 'solar' &&
      'bg-gradient-to-r from-[#D4A024] via-[#F2CE63] to-[#E5B83B] text-[#0B0C0B] border border-[#FCE08B]/75 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-2px_0_rgba(128,88,8,0.38),0_14px_34px_-10px_rgba(229,184,59,0.48),0_2px_8px_rgba(0,0,0,0.28)] hover:brightness-105 hover:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_18px_40px_-8px_rgba(229,184,59,0.58)]',
    className
  );

  const badgeStyles = cn(
    'flex items-center justify-center rounded-[7px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
    size === 'sm' ? 'h-7 w-7' : 'h-8 w-8',
    variant === 'dark' &&
      'bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]',
    variant === 'glass' &&
      'bg-[#E5B83B] text-[#0B0C0B]',
    variant === 'light' &&
      'bg-[#0B0C0B] text-[#E5B83B]',
    variant === 'solar' &&
      'bg-[#0B0C0B] text-[#F2CE63] shadow-[inset_0_1px_0_rgba(252,224,139,0.25)]'
  );

  const content = (
    <>
      <span>{label}</span>
      <span className={badgeStyles} aria-hidden="true">
        <ArrowRight
          weight="bold"
          className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-[2px]"
        />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={styles}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {content}
    </button>
  );
}
