import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock } from '@phosphor-icons/react';
import { PROCESS_STEPS } from '../data/geosolar';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';
import { cn } from '../lib/cn';

interface StepVisualMeta {
  image: string;
  caption: string;
  deliverables: string[];
}

const STEP_VISUALS: StepVisualMeta[] = [
  {
    image: '/images/about-engineering.jpg',
    caption: 'Levantamento solar, inclinação e sombreamento em Viseu',
    deliverables: [
      'Análise do diagrama de cargas e fatura atual',
      'Inspeção estrutural e elétrica no local',
    ],
  },
  {
    image: '/images/service-fotovoltaico.jpg',
    caption: 'Modelação de produção mensal e estudo financeiro rigoroso',
    deliverables: [
      'Simulação de produção horária para a Beira Alta',
      'Proposta transparente com equipamentos Tier-1',
    ],
  },
  {
    image: '/images/project-moradia.jpg',
    caption: 'Montagem limpa e certificada por equipa técnica residente',
    deliverables: [
      'Fixação estanque e cablagem oculta arquitetónica',
      'Ensaios elétricos, proteções e comissionamento',
    ],
  },
  {
    image: '/images/service-climatizacao.jpg',
    caption: 'Monitorização em tempo real e registo oficial na DGEG',
    deliverables: [
      'Comunicação prévia UPAC e articulação E-REDES',
      'App configurada + plano de manutenção preventiva',
    ],
  },
];

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Sticky Scroll Reveal observer: activates whichever chapter enters the center band
  useEffect(() => {
    const elements = stepRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const currentVisual = STEP_VISUALS[activeIndex] ?? STEP_VISUALS[0];

  return (
    <section
      id="processo"
      className="relative border-y border-[#E6DACB] bg-[#F6F1EA] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Sticky Editorial Visual Stage (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.75rem] leading-[1.06]">
                Do primeiro estudo ao sistema ligado.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4C5B53] max-w-[40ch]">
                Um processo técnico previsível, acompanhado de perto pela nossa
                equipa residente em Viseu.
              </p>
            </Reveal>

            {/* Synchronized Architectural Image Frame */}
            <div className="mt-8 overflow-hidden rounded-[24px] border border-[#E5DDD2] bg-white p-2.5 shadow-[0_24px_56px_-34px_rgba(15,20,18,0.16)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#ECE4D9]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentVisual.image}
                    src={currentVisual.image}
                    alt={currentStep.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.48, ease: SNAPPY_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                {/* Luminous Frosted Caption Bar (Zero Black Fill) */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/70 bg-[#FCF7F2]/92 px-3.5 py-2.5 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(15,20,18,0.22)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F056] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F1412]">
                      Fase {currentStep.step}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#55645C]">
                      <Clock weight="regular" className="h-3.5 w-3.5" />
                      {currentStep.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#18221D]">
                    {currentVisual.caption}
                  </p>
                </div>
              </div>

              {/* Micro Step Progress Rail */}
              <div className="mt-3 grid grid-cols-4 gap-1.5 px-1 pb-0.5">
                {PROCESS_STEPS.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Ver fase ${s.step}: ${s.title}`}
                    onClick={() => {
                      setActiveIndex(i);
                      stepRefs.current[i]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className="group py-1 text-left focus-visible:outline-none"
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE2D6]">
                      <motion.div
                        initial={false}
                        animate={{
                          width: i <= activeIndex ? '100%' : '0%',
                        }}
                        transition={{ duration: 0.35, ease: SNAPPY_EASE }}
                        className={cn(
                          'h-full rounded-full',
                          i === activeIndex ? 'bg-[#D9F056]' : 'bg-[#0F1412]/35'
                        )}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scrolling Narrative Chapters (7 cols) */}
          <div className="relative lg:col-span-7 lg:pt-4">
            <div className="relative space-y-6 lg:space-y-10">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const visual = STEP_VISUALS[idx];

                return (
                  <div
                    key={item.step}
                    data-step-index={idx}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'relative cursor-pointer rounded-[24px] border p-6 transition-[background-color,border-color,opacity,box-shadow] duration-300 sm:p-8 lg:min-h-[250px]',
                      isActive
                        ? 'border-[#D7CDC0] bg-white opacity-100 shadow-[0_24px_54px_-34px_rgba(15,20,18,0.18)]'
                        : 'border-[#E7DFD3] bg-[#FCF7F2]/65 opacity-60 hover:opacity-90'
                    )}
                  >
                    {/* Animated Left Active Rail */}
                    {isActive && (
                      <motion.span
                        layoutId="process-sticky-rail"
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 30,
                        }}
                        className="absolute top-6 bottom-6 left-0 w-1 rounded-r-full bg-[#D9F056]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          'inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 font-mono text-xs font-semibold transition-colors duration-300',
                          isActive
                            ? 'bg-[#D9F056] text-[#0F1412]'
                            : 'bg-[#EDE5D9] text-[#5B6A62]'
                        )}
                      >
                        {item.step}
                      </span>

                      <span className="rounded-full border border-[#E5DDD2] bg-[#FCF7F2] px-3 py-1 font-mono text-[11px] font-medium text-[#5A6961]">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#0F1412] sm:text-[1.75rem]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4C5B53]">
                      {item.description}
                    </p>

                    {/* Micro-animated Deliverables Reveal on Active Step */}
                    <AnimatePresence initial={false}>
                      {isActive && visual && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: SNAPPY_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 space-y-2.5 border-t border-[#EFE7DC] pt-4">
                            {visual.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-center gap-2.5 text-sm text-[#1E2B24]"
                              >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D9F056]/60 text-[#0F1412]">
                                  <Check weight="bold" className="h-3 w-3" />
                                </span>
                                <span>{d}</span>
                              </li>
                            ))}
                          </div>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
