import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, X } from '@phosphor-icons/react';
import { COMPANY, NAV_LINKS } from '../data/energicoimbra';
import { PrimaryCta, SNAPPY_EASE } from './ui/Primitives';
import { EnergicoimbraLogo } from './ui/EnergicoimbraLogo';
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
          'pointer-events-none mx-auto flex h-[56px] max-w-[1060px] items-center justify-between rounded-[16px] border border-transparent bg-transparent px-0.5 shadow-none transition-[max-width,background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:pointer-events-auto lg:px-4',
          scrolled
            ? 'lg:max-w-[1060px] lg:justify-between lg:border-[#E5B83B]/25 lg:bg-[#0E100E]/86 lg:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(252,224,139,0.14)] lg:backdrop-blur-2xl'
            : 'lg:max-w-[820px] lg:justify-center lg:border-transparent lg:bg-transparent lg:shadow-none'
        )}
      >
        {/* Brand Logo: Obsidian Glass Island on mobile scroll, crisp dark over Hero sky */}
        <a
          href="#topo"
          className={cn(
            'pointer-events-auto relative flex h-10 shrink-0 items-center rounded-[13px] transition-[background-color,border-color,box-shadow,padding,backdrop-filter] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B83B] lg:h-8 lg:rounded-lg lg:border-transparent lg:bg-transparent lg:px-0 lg:pl-1 lg:shadow-none lg:backdrop-blur-none',
            scrolled
              ? 'border border-[#E5B83B]/25 bg-[#0E100E]/90 px-3 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent px-0.5'
          )}
          aria-label="EnergiCoimbra — Página inicial"
        >
          <EnergicoimbraLogo tone={scrolled ? 'gold' : 'dark'} />
        </a>

        {/* Clean Centered Desktop Links */}
        <ul
          className={cn(
            'hidden items-center gap-1 transition-[margin] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:flex',
            scrolled ? 'lg:ml-0' : 'lg:ml-9'
          )}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-lg px-3.5 py-1.5 font-display text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B83B]',
                  scrolled
                    ? 'text-[#D6D9D2]/82 hover:bg-white/[0.06] hover:text-[#FCE08B]'
                    : 'text-[#0E100E]/82 hover:bg-white/35 hover:text-[#0E100E]'
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button — collapsed while inside Hero so logo + links stay optically centered */}
        <div
          className={cn(
            'pointer-events-auto flex items-center gap-2 transition-[max-width,opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]',
            scrolled
              ? 'lg:max-w-[270px] lg:opacity-100'
              : 'lg:pointer-events-none lg:max-w-0 lg:overflow-hidden lg:opacity-0'
          )}
        >
          <div
            aria-hidden={!scrolled}
            className={cn(
              'hidden transition-transform duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] lg:block',
              scrolled ? 'scale-100' : 'scale-95'
            )}
          >
            <PrimaryCta
              label={COMPANY.ctaPrimary}
              href="#contacto"
              onClick={onOpenContact}
              size="sm"
              variant="solar"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-[13px] border transition-all active:scale-95 lg:hidden',
              scrolled
                ? 'border-[#E5B83B]/25 bg-[#0E100E]/90 text-[#FCE08B] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl'
                : 'border-white/65 bg-white/45 text-[#0E100E] backdrop-blur-md'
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

      {/* Mobile Dark Obsidian Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SNAPPY_EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1060px] overflow-hidden rounded-[20px] border border-[#E5B83B]/25 bg-[#0E100E]/95 p-4 shadow-[0_24px_54px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 font-display text-[15px] font-medium text-[#F5F2EB] transition-colors hover:bg-white/[0.06] hover:text-[#FCE08B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3.5 border-t border-white/10 pt-3.5">
              <PrimaryCta
                label={COMPANY.ctaPrimary}
                href="#contacto"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                size="md"
                variant="solar"
                className="w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
