import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check, Clock } from '@phosphor-icons/react';
import { PROCESS_STEPS } from '../data/upperenergy';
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
    caption: 'Levantamento de consumo, área de telhado/solo e demanda de backup',
    deliverables: [
      'Estudo detalhado da conta de luz e picos de carga',
      'Avaliação técnica de cobertura, terreno para solo ou gerador',
    ],
  },
  {
    image: '/images/service-fotovoltaico.jpg',
    caption: 'Projeto transparente com potência exata e retorno financeiro em reais',
    deliverables: [
      'Dimensionamento sob medida com equipamentos certificados',
      'Proposta clara de economia mensal, anual e payback real',
    ],
  },
  {
    image: '/images/project-moradia.jpg',
    caption: 'Montagem solar, estrutura metálica de solo ou gerador em alto padrão',
    deliverables: [
      'Execução limpa em telhados, solo metálico e quadros industriais',
      'Acabamento técnico rigoroso e comissionamento completo',
    ],
  },
  {
    image: '/images/service-climatizacao.jpg',
    caption: 'Homologação na concessionária, monitoramento e suporte em Camaquã',
    deliverables: [
      'Aprovação completa junto à CEEE Equatorial / RGE',
      'Acompanhamento no celular + manutenção técnica contínua',
    ],
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Continuous, calm scroll-linked progression across the entire section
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
      className="gold-grid-bg relative border-y border-[#E5B83B]/15 bg-[#10110F] py-16 text-[#F5F2EB] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B83B]/25 bg-[#161715] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FCE08B] sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5B83B]" />
                Método W Upper Energy
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-[2.45rem] leading-[1.05]">
                Do diagnóstico técnico ao sistema{' '}
                <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
                  em plena potência.
                </span>
              </h2>
              <p className="mt-3 hidden max-w-[42ch] text-[14.5px] leading-relaxed text-[#9FA49C] sm:block">
                Execução direta, cronograma fechado e engenharia de precisão em
                Camaquã, Costa Doce e todo o Rio Grande do Sul.
              </p>
            </Reveal>

            {/* Desktop-only Sticky Visual Frame */}
            <div className="mt-5 hidden overflow-hidden rounded-[22px] border border-[#E5B83B]/25 bg-[#161715] p-2 shadow-[0_28px_60px_-30px_rgba(0,0,0,0.85)] lg:block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0B0C0B]">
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

                {/* Dark Frosted Glass Caption Bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-[#E5B83B]/25 bg-[#0B0C0B]/74 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-br from-[#FCE08B] to-[#C69214] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#0B0C0B]">
                      Etapa {currentStep.step}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-[#D8DCD5]">
                      <Clock weight="regular" className="h-3 w-3 text-[#E5B83B]" />
                      {currentStep.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium text-[#F5F2EB] line-clamp-1">
                    {currentVisual.caption}
                  </p>
                </div>
              </div>

              {/* Minimal Continuous Metallic Gold Progress Bar */}
              <div className="mt-2.5 px-1 pb-0.5">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#C69214] via-[#E5B83B] to-[#FCE08B]"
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
                      'relative flex cursor-pointer flex-col justify-between rounded-[24px] border p-6 transition-[background-color,border-color,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 lg:min-h-[36vh]',
                      isActive
                        ? 'border-[#E5B83B]/45 bg-[#181A16] opacity-100 shadow-[0_24px_54px_-32px_rgba(229,184,59,0.22)]'
                        : 'border-white/[0.07] bg-[#131412]/70 opacity-60 hover:border-[#E5B83B]/25 hover:opacity-90'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 font-mono text-xs font-bold transition-colors duration-300',
                            isActive
                              ? 'bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_0_16px_rgba(229,184,59,0.35)]'
                              : 'bg-white/[0.08] text-[#B3B8B0]'
                          )}
                        >
                          {item.step}
                        </span>

                        <span className="rounded-full border border-[#E5B83B]/25 bg-[#0B0C0B]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#FCE08B]">
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-[1.75rem] leading-tight">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.55] text-[#A3A8A0] sm:mt-2.5 sm:text-[15px] sm:leading-[1.6]">
                        {item.description}
                      </p>
                    </div>

                    <ul
                      className={cn(
                        'mt-5 hidden space-y-2 border-t border-white/[0.08] pt-4 transition-opacity duration-500 sm:block',
                        isActive ? 'opacity-100' : 'opacity-65'
                      )}
                    >
                      {visual.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#E8E4DB]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B]">
                            <Check weight="bold" className="h-3 w-3" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile-only inline photo below each chapter with smooth scroll-focus de-blur */}
                    <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#0B0C0B] lg:hidden">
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
