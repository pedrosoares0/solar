import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check, Clock } from '@phosphor-icons/react';
import { PROCESS_STEPS } from '../data/geosolar';
import { Reveal } from './ui/Primitives';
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
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Continuous, unhurried scroll-linked progression across the entire section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 25%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = PROCESS_STEPS.length;
    const next = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    if (next !== activeIndex) {
      setActiveIndex(next);
    }
  });

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const currentVisual = STEP_VISUALS[activeIndex] ?? STEP_VISUALS[0];

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="processo"
      ref={sectionRef}
      className="relative border-y border-[#0F1412]/10 bg-[#D9F056] py-20 text-[#0F1412] sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Sticky Editorial Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0F1412]/15 bg-[#FCF7F2] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1412]">
                Método GeoSolar · 0{activeIndex + 1} / 0{PROCESS_STEPS.length}
              </span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.85rem] leading-[1.04]">
                Do primeiro estudo ao sistema ligado.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#0F1412]/75 max-w-[42ch]">
                Um percurso técnico claro e acompanhado de perto pela nossa
                equipa residente em Viseu.
              </p>
            </Reveal>

            {/* Stacked GPU-Only Crossfade Visual Card (Zero Layout Reflow / Zero Flicker) */}
            <div className="mt-7 overflow-hidden rounded-[26px] border border-[#0F1412]/12 bg-[#FCF7F2] p-2.5 shadow-[0_28px_64px_-34px_rgba(15,20,18,0.28)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[19px] bg-[#E8E0D5]">
                {STEP_VISUALS.map((visual, i) => {
                  const isCurrent = i === activeIndex;
                  return (
                    <img
                      key={visual.image}
                      src={visual.image}
                      alt={PROCESS_STEPS[i]?.title ?? ''}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isCurrent
                          ? 'scale-100 opacity-100'
                          : 'scale-[1.04] opacity-0'
                      )}
                    />
                  );
                })}

                {/* Clean Ivory Frosted Caption Bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/80 bg-[#FCF7F2]/94 px-4 py-3 backdrop-blur-md shadow-[0_10px_24px_-12px_rgba(15,20,18,0.2)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#D9F056] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F1412]">
                      Fase {currentStep.step}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4C5B53]">
                      <Clock weight="regular" className="h-3.5 w-3.5" />
                      {currentStep.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium text-[#0F1412]">
                    {currentVisual.caption}
                  </p>
                </div>
              </div>

              {/* Continuous Scroll-Linked Progress Bar + Direct Step Buttons */}
              <div className="mt-3 px-1 pb-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0F1412]/10">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left rounded-full bg-[#0F1412]"
                  />
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                  {PROCESS_STEPS.map((s, i) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => scrollToStep(i)}
                      className={cn(
                        'rounded-lg py-1 font-mono text-[11px] font-semibold transition-colors',
                        i === activeIndex
                          ? 'bg-[#0F1412] text-[#D9F056]'
                          : 'text-[#0F1412]/55 hover:bg-[#0F1412]/8 hover:text-[#0F1412]'
                      )}
                    >
                      {s.step}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Unhurried Scrolling Chapters (7 cols — Zero Height Shift, Pure GPU Transitions) */}
          <div className="lg:col-span-7 lg:py-8">
            <div className="space-y-6 lg:space-y-12">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const visual = STEP_VISUALS[idx];

                return (
                  <div
                    key={item.step}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => scrollToStep(idx)}
                    className={cn(
                      'relative flex cursor-pointer flex-col justify-between rounded-[26px] border p-7 transition-[background-color,border-color,opacity,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-9 lg:min-h-[42vh]',
                      isActive
                        ? 'border-[#0F1412]/12 bg-[#FCF7F2] opacity-100 shadow-[0_28px_60px_-34px_rgba(15,20,18,0.24)]'
                        : 'border-[#0F1412]/14 bg-[#FCF7F2]/35 opacity-55 hover:opacity-85'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            'inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 font-mono text-xs font-semibold transition-colors duration-300',
                            isActive
                              ? 'bg-[#0F1412] text-[#D9F056]'
                              : 'bg-[#0F1412]/10 text-[#0F1412]'
                          )}
                        >
                          {item.step}
                        </span>

                        <span className="rounded-full border border-[#0F1412]/12 bg-white/70 px-3 py-1 font-mono text-[11px] font-medium text-[#2C3932]">
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-[#0F1412] sm:text-[2rem] leading-tight">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.65] text-[#2F3D35]">
                        {item.description}
                      </p>
                    </div>

                    {/* Always rendered (no layout-shifting height animation!) with crisp opacity highlight */}
                    <ul
                      className={cn(
                        'mt-7 space-y-2.5 border-t border-[#0F1412]/10 pt-5 transition-opacity duration-500',
                        isActive ? 'opacity-100' : 'opacity-60'
                      )}
                    >
                      {visual.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#18221D]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D9F056] text-[#0F1412]">
                            <Check weight="bold" className="h-3 w-3" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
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
