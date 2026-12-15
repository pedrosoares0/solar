import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check } from '@phosphor-icons/react';
import { PROCESS_STEPS } from '../data/sunnyclouds';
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
    caption: 'Levantamento de fatura elétrica, potência contratada e cobertura',
    deliverables: [
      'Análise detalhada dos consumos horários e tarifário',
      'Avaliação técnica de telhado, orientação solar e quadro elétrico',
    ],
  },
  {
    image: '/images/service-fotovoltaico.jpg',
    caption: 'Proposta transparente em euros com retorno realista e sem surpresas',
    deliverables: [
      'Dimensionamento rigoroso em kWp e opção de armazenamento híbrido',
      'Simulação clara de poupança mensal, anual e período de retorno',
    ],
  },
  {
    image: '/images/project-moradia.jpg',
    caption: 'Montagem limpa e execução elétrica qualificada perante a DGEG',
    deliverables: [
      'Instalação de módulos, inversor e proteções elétricas certificadas',
      'Comissionamento técnico acompanhado diretamente por Paulo Jorge Filipe',
    ],
  },
  {
    image: '/images/service-climatizacao.jpg',
    caption: 'Registo DGEG, ligação E-REDES e manutenção preventiva em Almada',
    deliverables: [
      'Comunicação prévia / registo UPAC na DGEG e articulação E-REDES',
      'Monitorização no telemóvel e suporte técnico próximo na Margem Sul',
    ],
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 22%', 'end 82%'],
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
      className="navy-grid-bg relative bg-[#0A1628] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-[2.45rem] leading-[1.05]">
                Da análise da fatura ao autoconsumo{' '}
                <span className="text-[#F2B705]">certificado DGEG.</span>
              </h2>
              <p className="mt-3 hidden max-w-[42ch] text-[14.5px] leading-relaxed text-[#94A6BF] sm:block">
                Processo claro, acompanhamento direto em obra e licenciamento
                tratado de ponta a ponta em Almada, Margem Sul e Grande Lisboa.
              </p>
            </Reveal>

            {/* Desktop-only Sticky Visual Frame */}
            <div className="mt-5 hidden overflow-hidden rounded-[22px] border border-white/10 bg-[#11223B] p-2 lg:block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0A1628]">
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
                        'absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isCurrent
                          ? 'scale-[1.02] opacity-100 blur-0'
                          : 'scale-[1.1] opacity-0 blur-[10px]'
                      )}
                    />
                  );
                })}

                {/* Clean Dark Navy Caption Bar (zero duration pill) */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-[#0A1628]/88 px-4 py-3 backdrop-blur-xl">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F2B705]">
                    Etapa {currentStep.step}
                  </span>
                  <p className="mt-1 text-[13px] font-medium text-white line-clamp-1">
                    {currentVisual.caption}
                  </p>
                </div>
              </div>

              {/* Minimal Continuous Gold Progress Bar */}
              <div className="mt-2.5 px-1 pb-0.5">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left rounded-full bg-[#F2B705]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Balanced Scrolling Chapters (7 cols) */}
          <div className="lg:col-span-7 lg:py-6">
            <div className="space-y-5 lg:space-y-8">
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
                      'relative flex cursor-pointer flex-col justify-between rounded-[22px] border p-6 transition-[background-color,border-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 lg:min-h-[36vh]',
                      isActive
                        ? 'border-[#F2B705]/60 bg-[#142947] opacity-100'
                        : 'border-white/10 bg-[#11223B]/75 opacity-65 hover:border-white/25 hover:opacity-90'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 font-mono text-xs font-bold transition-colors duration-300',
                            isActive
                              ? 'bg-[#F2B705] text-[#0A1628]'
                              : 'bg-white/10 text-[#B6C4D8]'
                          )}
                        >
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem] leading-tight">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.55] text-[#B6C4D8] sm:mt-2.5 sm:text-[15px] sm:leading-[1.6]">
                        {item.description}
                      </p>
                    </div>

                    <ul
                      className={cn(
                        'mt-5 hidden space-y-2 border-t border-white/10 pt-4 transition-opacity duration-500 sm:block',
                        isActive ? 'opacity-100' : 'opacity-65'
                      )}
                    >
                      {visual.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2.5 text-[13.5px] font-medium text-white/95"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2B705] text-[#0A1628]">
                            <Check weight="bold" className="h-3 w-3" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile-only inline photo below each chapter */}
                    <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#0A1628] lg:hidden">
                      <img
                        src={visual.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          'h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isActive
                            ? 'scale-[1.01] opacity-100 blur-0'
                            : 'scale-[1.08] opacity-75 blur-[6px]'
                        )}
                      />
                    </div>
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
