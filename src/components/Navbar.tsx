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
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-8 sm:pt-4">
      <motion.nav
        aria-label="Navegação principal"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: SNAPPY_EASE }}
        className={cn(
          'pointer-events-auto mx-auto flex h-[62px] max-w-[1360px] items-center justify-between rounded-full border px-4 sm:px-5 transition-[background-color,border-color,box-shadow] duration-300 backdrop-blur-2xl',
          scrolled
            ? 'border-[#E3DACD]/90 bg-[#FCF7F2]/80 shadow-[0_14px_40px_-16px_rgba(15,20,18,0.2),inset_0_1px_0_rgba(255,255,255,0.92)]'
            : 'border-white/75 bg-white/52 shadow-[0_12px_36px_-14px_rgba(15,20,18,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]'
        )}
      >
        {/* Brand Logo */}
        <a
          href="#topo"
          className="flex shrink-0 items-center rounded-full py-1 pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5]"
          aria-label="GeoSolar — Página inicial"
        >
          <img
            src="/images/logo-geo.png"
            alt="GeoSolar"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </a>

        {/* Clean Centered Single-Line Links */}
        <ul className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-[14px] font-medium text-[#16201B]/80 transition-colors duration-200 hover:bg-white/65 hover:text-[#0F1412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Soft-3D Glass / Dark Action */}
        <div className="flex items-center gap-2.5">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(15,20,18,0.18)] backdrop-blur-md transition-transform active:scale-95 lg:hidden"
          >
            {mobileOpen ? (
              <X weight="bold" className="h-5 w-5" />
            ) : (
              <List weight="bold" className="h-5 w-5" />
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
            className="pointer-events-auto mx-auto mt-2.5 max-w-[1360px] overflow-hidden rounded-[24px] border border-white/80 bg-[#FCF7F2]/92 p-5 shadow-[0_24px_54px_-20px_rgba(15,20,18,0.22)] backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-[#0F1412] transition-colors hover:bg-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#E5DDD2] pt-4">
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
