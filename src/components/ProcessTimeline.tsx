import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check, Clock } from '@phosphor-icons/react';
import { PROCESS_STEPS } from '../data/starlux';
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
    caption: 'Análise da conta de luz, telhado e irradiação no Rio Grande do Sul',
    deliverables: [
      'Estudo detalhado do consumo mensal em kWh e reais',
      'Avaliação técnica da cobertura e sombreamento',
    ],
  },
  {
    image: '/images/service-fotovoltaico.jpg',
    caption: 'Projeto sob medida com estimativa clara de economia e retorno',
    deliverables: [
      'Melhor custo-benefício com equipamentos certificados',
      'Simulação transparente de economia e financiamento',
    ],
  },
  {
    image: '/images/project-moradia.jpg',
    caption: 'Instalação ágil e limpa com equipe própria Starlux (sem terceiros)',
    deliverables: [
      'Time próprio de engenharia e instaladores treinados',
      'Acabamento cuidadoso e cumprimento rigoroso do prazo',
    ],
  },
  {
    image: '/images/service-climatizacao.jpg',
    caption: 'Aprovação na concessionária, monitoramento e manutenção preventiva',
    deliverables: [
      'Homologação completa na RGE / CEEE Equatorial',
      'Acompanhamento no celular + suporte e check-up contínuo',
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
      className="relative border-y border-[#042A47]/15 bg-[#042A47] py-16 text-[#FCF7F2] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Column — compact vertical proportions so 100% fits cleanly above bottom edge */}
          <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5AE00]/40 bg-[#F5AE00] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#042A47]">
                Método Starlux · 0{activeIndex + 1} / 0{PROCESS_STEPS.length}
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-[2.35rem] leading-[1.06]">
                Do primeiro estudo ao sistema gerando economia.
              </h2>
              <p className="mt-2.5 hidden max-w-[42ch] text-[14.5px] leading-relaxed text-white/78 sm:block">
                Um processo claro, pontual e executado 100% pela nossa equipe
                própria em Novo Hamburgo e todo o Rio Grande do Sul.
              </p>
            </Reveal>

            {/* Desktop-only Sticky Visual Frame (each chapter has its own inline photo below on mobile) */}
            <div className="mt-5 hidden overflow-hidden rounded-[22px] border border-[#0F1412]/12 bg-[#FCF7F2] p-2 shadow-[0_24px_54px_-32px_rgba(15,20,18,0.26)] lg:block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E8E0D5]">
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

                {/* Frosted Translucent Glass Caption Bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/55 bg-white/48 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_30px_-14px_rgba(15,20,18,0.28),inset_0_1px_0_rgba(255,255,255,0.65)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#F5AE00] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#042A47]">
                      Etapa {currentStep.step}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-[#0F1412]/80">
                      <Clock weight="regular" className="h-3 w-3" />
                      {currentStep.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium text-[#0F1412] line-clamp-1">
                    {currentVisual.caption}
                  </p>
                </div>
              </div>

              {/* Minimal Continuous Progress Bar */}
              <div className="mt-2.5 px-1 pb-0.5">
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#0F1412]/10">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left rounded-full bg-[#042A47]"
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
                        ? 'border-white/15 bg-[#FCF7F2] opacity-100 shadow-[0_24px_54px_-32px_rgba(0,0,0,0.38)]'
                        : 'border-white/15 bg-[#FCF7F2]/22 opacity-60 hover:opacity-85'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 font-mono text-xs font-semibold transition-colors duration-300',
                            isActive
                              ? 'bg-[#042A47] text-[#F5AE00]'
                              : 'bg-white/20 text-white'
                          )}
                        >
                          {item.step}
                        </span>

                        <span className="rounded-full border border-[#042A47]/12 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-[#042A47]">
                          {item.duration}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          'mt-5 font-display text-2xl font-medium tracking-tight sm:text-[1.75rem] leading-tight transition-colors',
                          isActive ? 'text-[#042A47]' : 'text-white'
                        )}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={cn(
                          'mt-2 max-w-[54ch] text-[14px] leading-[1.55] sm:mt-2.5 sm:text-[15px] sm:leading-[1.6] transition-colors',
                          isActive ? 'text-[#2F3D35]' : 'text-white/80'
                        )}
                      >
                        {item.description}
                      </p>
                    </div>

                    <ul
                      className={cn(
                        'mt-5 hidden space-y-2 border-t pt-4 transition-opacity duration-500 sm:block',
                        isActive
                          ? 'border-[#042A47]/10 opacity-100'
                          : 'border-white/15 opacity-65'
                      )}
                    >
                      {visual.deliverables.map((d) => (
                        <li
                          key={d}
                          className={cn(
                            'flex items-center gap-2.5 text-[13.5px] font-medium',
                            isActive ? 'text-[#18221D]' : 'text-white/88'
                          )}
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5AE00] text-[#042A47]">
                            <Check weight="bold" className="h-3 w-3" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile-only inline photo below each chapter with smooth scroll-focus de-blur */}
                    <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#E8E0D5] lg:hidden">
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
