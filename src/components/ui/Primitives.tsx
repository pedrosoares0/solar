import { type ReactNode } from 'react';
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

export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: SNAPPY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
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
 * Architectural rounded-rectangle CTA with inner arrow square
 * matching the refined clean-tech aesthetic of the reference.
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
    'group inline-flex items-center justify-between gap-3 rounded-[12px] font-medium whitespace-nowrap transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5] focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none',
    size === 'sm' && 'pl-4 pr-1.5 py-1.5 text-[13.5px]',
    size === 'md' && 'pl-4 pr-1.5 py-1.5 text-[14.5px]',
    size === 'lg' && 'pl-5 pr-2 py-2 text-[14.5px]',
    variant === 'dark' &&
      'bg-[#0F1412] text-white shadow-[0_12px_28px_-12px_rgba(15,20,18,0.45)] hover:bg-[#1B2420]',
    variant === 'glass' &&
      'border border-white/55 bg-white/48 text-[#0F1412] backdrop-blur-md shadow-[0_6px_20px_-12px_rgba(15,20,18,0.18)] hover:bg-white/70',
    variant === 'light' &&
      'bg-[#FCF7F2] text-[#0F1412] shadow-[0_10px_28px_-10px_rgba(15,20,18,0.22)] hover:bg-white',
    variant === 'solar' &&
      'bg-[#FF7A00] text-white font-semibold shadow-[0_12px_28px_-10px_rgba(255,122,0,0.45)] hover:bg-[#E86F00]',
    className
  );

  const badgeStyles = cn(
    'flex items-center justify-center rounded-[8px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
    size === 'sm' ? 'h-7 w-7' : 'h-8 w-8',
    variant === 'dark' && 'bg-[#D9F056] text-[#0F1412]',
    variant === 'glass' && 'bg-[#0F1412] text-white',
    variant === 'light' && 'bg-[#0F1412] text-[#D9F056]',
    variant === 'solar' && 'bg-[#0F1412] text-[#FFC200]'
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
