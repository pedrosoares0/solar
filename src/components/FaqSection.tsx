import { useState } from 'react';
import { FAQ_ITEMS } from '../data/geosolar';
import { cn } from '../lib/cn';

const FAQ_IMAGES = [
  '/images/service-fotovoltaico.jpg',
  '/images/project-moradia.jpg',
  '/images/project-industria.jpg',
  '/images/about-engineering.jpg',
  '/images/service-climatizacao.jpg',
];

/**
 * Light architectural adaptation of Cue Foundations (cue122) Split-Panel Image-Synced FAQ.
 * Pure CSS grid-row transitions on the left paired with cross-fading de-blurring photography on the right.
 */
export function FaqSection() {
  const [active, setActive] = useState<number | null>(0);
  const [lastImg, setLastImg] = useState<number>(0);

  const onToggle = (i: number) => {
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
      className="flex min-h-[90dvh] flex-col justify-center border-t border-[#E5DDD2] bg-[#F6F1EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid min-h-[620px] grid-cols-1 overflow-hidden rounded-[28px] border border-[#E5DDD2] bg-white shadow-[0_24px_60px_-38px_rgba(15,20,18,0.16)] lg:grid-cols-2">
          {/* Left Panel — Light Cream/White Editorial Accordion */}
          <div className="flex flex-col justify-between bg-[#FCF7F2] px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F1412]">
                Perguntas Frequentes
              </span>
              <span className="rounded-full bg-[#D9F056] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums">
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
                    className="border-b border-[#0F1412]/14 first:border-t"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => onToggle(i)}
                      className={cn(
                        'grid w-full grid-cols-[34px_1fr_20px] items-center gap-x-5 py-5 text-left text-[#0F1412] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none',
                        isOpen ? 'opacity-100' : 'opacity-40 hover:opacity-72'
                      )}
                    >
                      <span className="font-mono text-xs font-bold tracking-tight tabular-nums">
                        {num}
                      </span>
                      <span className="font-display text-[17px] font-medium leading-snug tracking-[-0.015em] sm:text-[18.5px]">
                        {item.question}
                      </span>
                      <span
                        className="relative inline-block h-3.5 w-3.5 justify-self-end"
                        aria-hidden="true"
                      >
                        <span
                          className={cn(
                            'absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-[#0F1412] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            isOpen && 'rotate-90'
                          )}
                        />
                        <span
                          className={cn(
                            'absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-[#0F1412] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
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
                          <p className="pb-6 text-[14.5px] leading-[1.6] text-[#4C5B53]">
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
          <div className="relative min-h-[300px] overflow-hidden bg-[#EAE2D7] lg:min-h-full">
            {FAQ_ITEMS.map((item, i) => {
              const isCurrent = lastImg === i;
              return (
                <img
                  key={item.question}
                  src={FAQ_IMAGES[i % FAQ_IMAGES.length]}
                  alt={item.question}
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
