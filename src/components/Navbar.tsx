import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, X } from '@phosphor-icons/react';
import { COMPANY, NAV_LINKS } from '../data/speedsun';
import { PrimaryCta, SNAPPY_EASE } from './ui/Primitives';
import { cn } from '../lib/cn';

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('topo');
      const threshold = heroEl
        ? Math.max(180, heroEl.offsetHeight * 0.48)
        : 320;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        aria-label="Navegação principal"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: SNAPPY_EASE }}
        className={cn(
          'pointer-events-none mx-auto flex h-[54px] max-w-[1040px] items-center justify-between rounded-[16px] border border-transparent bg-transparent px-0.5 shadow-none transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:pointer-events-auto lg:px-4',
          scrolled
            ? 'lg:border-white/85 lg:bg-[#FCF7F2]/82 lg:shadow-[0_12px_34px_-14px_rgba(15,20,18,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] lg:backdrop-blur-2xl'
            : 'lg:border-transparent lg:bg-transparent lg:shadow-none'
        )}
      >
        {/* Brand Logo: compact floating glass island on mobile scroll (no full-width bar); bare in Hero & desktop */}
        <a
          href="#topo"
          className={cn(
            'pointer-events-auto relative flex h-10 shrink-0 items-center rounded-[13px] transition-[background-color,border-color,box-shadow,padding,backdrop-filter] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57A23] lg:h-7 lg:rounded-lg lg:border-transparent lg:bg-transparent lg:px-0 lg:pl-1 lg:shadow-none lg:backdrop-blur-none',
            scrolled
              ? 'border border-white/90 bg-[#FCF7F2]/88 px-3 shadow-[0_8px_22px_-8px_rgba(15,20,18,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent px-0.5'
          )}
          aria-label="SpeedSun — Página inicial"
        >
          <span className="relative flex h-[22px] items-center sm:h-[26px] lg:h-[28px]">
            {/* Full-color logo (determines exact aspect width + appears on scroll) */}
            <img
              src="/images/logo-speedsuntexto.webp"
              alt="SpeedSun — Energias Renováveis"
              className={cn(
                'h-full w-auto object-contain transition-opacity duration-400',
                scrolled ? 'opacity-100' : 'opacity-0'
              )}
            />
            {/* Masked crisp black logo over Hero sky */}
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-0 bg-[#0F1412] transition-opacity duration-400',
                scrolled ? 'opacity-0' : 'opacity-100'
              )}
              style={{
                maskImage: "url('/images/logo-speedsuntexto.webp')",
                WebkitMaskImage: "url('/images/logo-speedsuntexto.webp')",
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'left center',
                WebkitMaskPosition: 'left center',
              }}
            />
          </span>
        </a>

        {/* Clean Centered Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-lg px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57A23]',
                  scrolled
                    ? 'text-[#25312B]/80 hover:bg-[#0F1412]/[0.05] hover:text-[#0F1412]'
                    : 'text-[#0F1412]/80 hover:bg-white/30 hover:text-[#0F1412]'
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Compact Soft-3D Action — hidden while inside Hero, smoothly revealed on scroll */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div
            aria-hidden={!scrolled}
            className={cn(
              'hidden transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] lg:block',
              scrolled
                ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none -translate-y-1 scale-95 opacity-0'
            )}
          >
            <PrimaryCta
              label={COMPANY.ctaPrimary}
              href="#contacto"
              onClick={onOpenContact}
              size="sm"
              variant="dark"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-[13px] border text-[#0F1412] transition-all active:scale-95 lg:hidden',
              scrolled
                ? 'border-white/90 bg-[#FCF7F2]/88 shadow-[0_8px_22px_-8px_rgba(15,20,18,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl'
                : 'border-white/65 bg-white/45 backdrop-blur-md'
            )}
          >
            {mobileOpen ? (
              <X weight="bold" className="h-4.5 w-4.5" />
            ) : (
              <List weight="bold" className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SNAPPY_EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1040px] overflow-hidden rounded-[20px] border border-white/85 bg-[#FCF7F2]/94 p-4 shadow-[0_24px_54px_-20px_rgba(15,20,18,0.22)] backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#0F1412] transition-colors hover:bg-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3.5 border-t border-[#E5DDD2] pt-3.5">
              <PrimaryCta
                label={COMPANY.ctaPrimary}
                href="#contacto"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                size="md"
                variant="dark"
                className="w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
