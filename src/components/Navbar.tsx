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
    const onScroll = () => setScrolled(window.scrollY > 48);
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
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-[#E6DACB]/85 bg-[#FCF7F2]/88 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <motion.nav
        aria-label="Navegação principal"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: SNAPPY_EASE }}
        className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8"
      >
        {/* Brand Logo */}
        <a
          href="#topo"
          className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5]"
          aria-label="GeoSolar — Página inicial"
        >
          <img
            src="/images/logo-geo.png"
            alt="GeoSolar"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </a>

        {/* Minimal Centered Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[14px] font-normal text-[#141D19]/80 transition-colors duration-200 hover:text-[#0F1412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008FD5] rounded-md px-1 py-0.5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <PrimaryCta
              label={COMPANY.ctaPrimary}
              href="#contacto"
              onClick={onOpenContact}
              size="sm"
              variant={scrolled ? 'dark' : 'glass'}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#0F1412]/12 bg-white/55 text-[#0F1412] backdrop-blur-md transition-transform active:scale-95 lg:hidden"
          >
            {mobileOpen ? (
              <X weight="bold" className="h-5 w-5" />
            ) : (
              <List weight="bold" className="h-5 w-5" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: SNAPPY_EASE }}
            className="mx-4 mb-4 overflow-hidden rounded-[20px] border border-[#E6DACB] bg-[#FCF7F2]/96 p-5 shadow-[0_24px_50px_-20px_rgba(14,26,20,0.25)] backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-[15px] font-medium text-[#0F1412] transition-colors hover:bg-[#F3EAE0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#E6DACB] pt-4">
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
