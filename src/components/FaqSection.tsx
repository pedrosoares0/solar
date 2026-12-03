import { useState } from 'react';
import { FAQ_ITEMS } from '../data/geosolar';
import { Reveal } from './ui/Primitives';
import { cn } from '../lib/cn';

/**
 * Clean, lightweight collapsible FAQ cards — all closed by default, smooth CSS grid-row reveal on click.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((curr) => (curr === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#E5DDD2] bg-[#FCF7F2] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[920px] px-5 sm:px-10">
        <Reveal className="text-center">
          <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.6rem] leading-[1.06]">
            Perguntas frequentes
          </h2>
          <p className="mx-auto mt-3 hidden max-w-[52ch] text-[14.5px] leading-relaxed text-[#4C5B53] sm:block sm:text-[15.5px]">
            Esclarecimentos diretos sobre licenciamento DGEG, baterias, retorno
            do investimento e assistência técnica em Viseu.
          </p>
        </Reveal>

        <div className="mt-8 space-y-2.5 sm:mt-10 sm:space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={item.question}
                className={cn(
                  'overflow-hidden rounded-[18px] border bg-white transition-[border-color,box-shadow] duration-200 sm:rounded-[20px]',
                  isOpen
                    ? 'border-[#0F1412]/16 shadow-[0_14px_34px_-24px_rgba(15,20,18,0.18)]'
                    : 'border-[#E5DDD2] hover:border-[#D4C9BA]'
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#D9F056] focus-visible:ring-inset sm:px-6 sm:py-5"
                >
                  <span className="font-display text-[15.5px] font-medium leading-snug tracking-[-0.015em] text-[#0F1412] sm:text-[17.5px]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                      isOpen
                        ? 'bg-[#D9F056] text-[#0F1412]'
                        : 'bg-[#F4ECE2] text-[#0F1412]'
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

                {/* Pure CSS grid-template-rows smooth collapsible body */}
                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t border-[#F0E9DF] px-5 pt-3.5 pb-5 sm:px-6 sm:pt-4 sm:pb-6">
                      <p className="text-[14px] leading-[1.65] text-[#4C5B53] sm:text-[15px]">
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
    </section>
  );
}
