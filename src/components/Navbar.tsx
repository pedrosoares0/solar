import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, X } from '@phosphor-icons/react';
import { COMPANY, NAV_LINKS } from '../data/geosolar';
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
          'pointer-events-auto mx-auto flex h-[54px] max-w-[1040px] items-center justify-between rounded-[16px] border px-3.5 sm:px-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]',
          scrolled
            ? 'border-white/85 bg-[#FCF7F2]/82 shadow-[0_12px_34px_-14px_rgba(15,20,18,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl'
            : 'border-transparent bg-transparent shadow-none'
        )}
      >
        {/* Brand Logo: Crisp Cream-Beige (#FCF7F2) inside Hero -> Full-Color on scroll */}
        <a
          href="#topo"
          className="relative flex h-7 shrink-0 items-center rounded-lg pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5]"
          aria-label="GeoSolar — Página inicial"
        >
          {/* Full-color logo (determines exact aspect width + appears on scroll) */}
          <img
            src="/images/logo-geo.png"
            alt="GeoSolar"
            className={cn(
              'h-[26px] sm:h-[28px] w-auto object-contain transition-opacity duration-400',
              scrolled ? 'opacity-100' : 'opacity-0'
            )}
          />
          {/* Masked warm cream-beige logo over Hero sky */}
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 left-1 bg-[#FCF7F2] transition-opacity duration-400 drop-shadow-[0_1px_6px_rgba(15,20,18,0.12)]',
              scrolled ? 'opacity-0' : 'opacity-100'
            )}
            style={{
              maskImage: "url('/images/logo-geo.png')",
              WebkitMaskImage: "url('/images/logo-geo.png')",
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
              maskPosition: 'left center',
              WebkitMaskPosition: 'left center',
            }}
          />
        </a>

        {/* Clean Centered Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-lg px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5]',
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

        {/* Compact Soft-3D Action */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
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
              'inline-flex h-9 w-9 items-center justify-center rounded-[11px] border text-[#0F1412] transition-all active:scale-95 lg:hidden',
              scrolled
                ? 'border-[#E5DDD2] bg-white/80'
                : 'border-white/60 bg-white/45 backdrop-blur-md'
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
