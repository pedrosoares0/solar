import { useState } from 'react';
import { FAQ_ITEMS } from '../data/bestsol';
import { Reveal } from './ui/Primitives';
import { cn } from '../lib/cn';

const FAQ_IMAGES = [
  '/images/service-fotovoltaico.jpg',
  '/images/project-moradia.jpg',
  '/images/project-industria.jpg',
  '/images/about-engineering.jpg',
  '/images/service-climatizacao.jpg',
];

/**
 * Responsive FAQ section:
 * - Mobile (< lg): simplified closed collapsible cards without images.
 * - Desktop (>= lg): original Cue Foundations (cue122) split-panel image-synced FAQ.
 */
export function FaqSection() {
  // Mobile state: all closed by default
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  // Desktop state: first item open + synced architectural photo
  const [active, setActive] = useState<number | null>(0);
  const [lastImg, setLastImg] = useState<number>(0);

  const toggleMobile = (idx: number) => {
    setMobileOpen((curr) => (curr === idx ? null : idx));
  };

  const toggleDesktop = (i: number) => {
    if (active === i) {
      setActive(null);
      return;
    }
    setActive(i);
    setLastImg(i);
  };

  return (
    <section
      id="faq"
      className="flex flex-col justify-center border-y border-white/[0.07] bg-[#151614] py-14 text-[#F5F2EB] lg:min-h-[90dvh] lg:py-20"
    >
      {/* Mobile (< lg): Simple closed dark collapsible cards without images */}
      <div className="mx-auto w-full max-w-[920px] px-5 sm:px-10 lg:hidden">
        <Reveal className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-[#F5F2EB] leading-[1.06]">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-7 space-y-2.5">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = mobileOpen === i;

            return (
              <div
                key={item.question}
                className={cn(
                  'overflow-hidden rounded-[18px] border bg-[#1D1F1C] transition-[border-color,box-shadow] duration-200',
                  isOpen
                    ? 'border-[#F2CE00]/40 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.65)]'
                    : 'border-white/[0.08] hover:border-white/15'
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleMobile(i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE00] focus-visible:ring-inset"
                >
                  <span className="font-display text-[15.5px] font-medium leading-snug tracking-[-0.015em] text-[#F5F2EB]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                      isOpen
                        ? 'bg-[#F2CE00] text-[#111311]'
                        : 'bg-white/10 text-[#F5F2EB]'
                    )}
                  >
                    <span
                      className={cn(
                        'absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen && 'rotate-90 scale-y-0'
                      )}
                    />
                    <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                  </span>
                </button>

                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t border-white/[0.07] px-5 pt-3.5 pb-5">
                      <p className="text-[14px] leading-[1.65] text-[#A8ADA5]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop (>= lg): Dark Graphite split-panel image-synced FAQ */}
      <div className="mx-auto hidden w-full max-w-[1440px] px-12 lg:block">
        <div className="grid min-h-[620px] grid-cols-2 overflow-hidden rounded-[28px] border border-white/10 bg-[#1B1D1A] shadow-[0_24px_60px_-38px_rgba(0,0,0,0.65)]">
          {/* Left Panel — Dark Editorial Accordion */}
          <div className="flex flex-col justify-between bg-[#1B1D1A] px-14 py-14">
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5F2EB]">
                Perguntas Frequentes
              </span>
              <span className="rounded-full bg-[#F2CE00] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111311] tabular-nums">
                {String((lastImg ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(FAQ_ITEMS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="my-auto">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = active === i;
                const num = String(i + 1).padStart(2, '0');
                return (
                  <div
                    key={item.question}
                    className="border-b border-white/12 first:border-t"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDesktop(i)}
                      className={cn(
                        'grid w-full grid-cols-[34px_1fr_20px] items-center gap-x-5 py-5 text-left text-[#F5F2EB] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none',
                        isOpen ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                      )}
                    >
                      <span className="font-mono text-xs font-bold tracking-tight text-[#F2CE00] tabular-nums">
                        {num}
                      </span>
                      <span className="font-display text-[18.5px] font-medium leading-snug tracking-[-0.015em]">
                        {item.question}
                      </span>
                      <span
                        className="relative inline-block h-3.5 w-3.5 justify-self-end"
                        aria-hidden="true"
                      >
                        <span
                          className={cn(
                            'absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-[#F5F2EB] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            isOpen && 'rotate-90'
                          )}
                        />
                        <span
                          className={cn(
                            'absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-[#F5F2EB] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            isOpen && 'rotate-180'
                          )}
                        />
                      </span>
                    </button>

                    {/* Pure CSS grid-template-rows smooth accordion body */}
                    <div className="grid grid-cols-[34px_1fr_20px] gap-x-5">
                      <span />
                      <div
                        className={cn(
                          'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        )}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <p className="pb-6 text-[14.5px] leading-[1.6] text-[#A8ADA5]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                      <span />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel — Image-Synced De-Blurring Architectural Photography */}
          <div className="relative min-h-full overflow-hidden bg-[#121311]">
            {FAQ_ITEMS.map((item, i) => {
              const isCurrent = lastImg === i;
              return (
                <img
                  key={item.question}
                  src={FAQ_IMAGES[i % FAQ_IMAGES.length]}
                  alt={item.question}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isCurrent
                      ? 'scale-[1.02] opacity-100 blur-0'
                      : 'scale-[1.12] opacity-0 blur-[14px]'
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
