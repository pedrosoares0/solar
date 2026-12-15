import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  ChartLineUp,
  Fan,
  HouseLine,
  Lightning,
  ShieldCheck,
} from '@phosphor-icons/react';
import { Reveal } from './ui/Primitives';
import { cn } from '../lib/cn';

interface SolutionsStageProps {
  onSelectService: (serviceTitle: string) => void;
}

interface BenefitSolutionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: typeof HouseLine;
}

const BENEFIT_ITEMS: BenefitSolutionItem[] = [
  {
    id: 'autoconsumo',
    title: 'Autoconsumo Solar Fotovoltaico',
    description:
      'Dimensionamento e instalação de painéis solares para moradias e empresas em Almada, Margem Sul e Grande Lisboa, focados na máxima poupança na fatura.',
    image: '/images/service-fotovoltaico.jpg',
    icon: HouseLine,
  },
  {
    id: 'baterias',
    title: 'Sistemas Híbridos & Armazenamento com Baterias',
    description:
      'Inversores híbridos e baterias de lítio que armazenam a energia solar excedente do dia para utilização noturna e maior independência da rede elétrica.',
    image: '/images/service-aerotermia.jpg',
    icon: BatteryCharging,
  },
  {
    id: 'eletrica-dgeg',
    title: 'Instalações Elétricas Certificadas DGEG',
    description:
      'Execução e remodelação de quadros elétricos, redes de distribuição e projetos elétricos com qualificação técnica perante a DGEG.',
    image: '/images/project-industria.jpg',
    icon: Lightning,
  },
  {
    id: 'consultoria',
    title: 'Consultoria & Análise Detalhada de Fatura',
    description:
      'Estudo minucioso dos seus consumos horários, potência contratada e retorno em euros antes de avançar — sem sobredimensionamentos nem surpresas.',
    image: '/images/about-engineering.jpg',
    icon: ChartLineUp,
  },
  {
    id: 'climatizacao',
    title: 'Climatização & Eficiência Energética',
    description:
      'Integração de soluções de climatização eficientes com a sua produção solar, reduzindo custos de aquecimento e arrefecimento ao longo de todo o ano.',
    image: '/images/service-climatizacao.jpg',
    icon: Fan,
  },
  {
    id: 'licenciamento',
    title: 'Licenciamento DGEG, E-REDES & Manutenção',
    description:
      'Registo completo de UPAC na DGEG, articulação com a E-REDES para contagem bidirecional e manutenção preventiva para proteger o seu investimento.',
    image: '/images/project-moradia.jpg',
    icon: ShieldCheck,
  },
];

export function SolutionsStage({ onSelectService }: SolutionsStageProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="solucoes"
      className="relative flex min-h-[92dvh] flex-col justify-center bg-white py-14 text-[#0A1628] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-[#0A1628] sm:text-[2.7rem] leading-[1.04]">
            Soluções solares e elétricas com{' '}
            <span className="text-[#C48F00]">rigor DGEG.</span>
          </h2>
          <p className="hidden max-w-md text-[14.5px] leading-relaxed text-[#475569] sm:block">
            Do autoconsumo fotovoltaico e baterias até quadros elétricos
            certificados, climatização e licenciamento completo em Almada e
            Grande Lisboa.
          </p>
        </Reveal>

        {/* Crisp White & Dark Navy Architectural Split Showcase */}
        <div className="mt-7 rounded-[24px] border border-[#DCE4F0] bg-[#F4F7FB] p-2.5 sm:p-3">
          <div className="grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-12 lg:gap-3">
            {/* Left Vertical Interactive Stack (6 cols) */}
            <div className="flex flex-col gap-2 lg:col-span-6">
              {BENEFIT_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      onSelectService(item.title);
                    }}
                    className={cn(
                      'group w-full rounded-[16px] border px-5 py-3.5 text-left transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]',
                      isActive
                        ? 'border-[#0A1628] bg-[#0A1628] text-white'
                        : 'border-[#DCE4F0] bg-white text-[#0A1628] hover:border-[#0A1628]/35'
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200',
                            isActive
                              ? 'bg-[#F2B705] text-[#0A1628]'
                              : 'bg-[#F4F7FB] text-[#0A1628] group-hover:bg-[#0A1628] group-hover:text-[#F2B705]'
                          )}
                        >
                          <Icon weight="bold" className="h-[17px] w-[17px]" />
                        </span>
                        <span
                          className={cn(
                            'font-display text-[15.5px] font-semibold tracking-[-0.015em] transition-colors sm:text-[16.5px]',
                            isActive ? 'text-white' : 'text-[#0A1628]'
                          )}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                          isActive
                            ? 'text-[#F2B705]'
                            : 'text-[#64748B] group-hover:text-[#0A1628]'
                        )}
                        aria-hidden="true"
                      >
                        {isActive ? (
                          <ArrowUpRight weight="bold" className="h-4 w-4" />
                        ) : (
                          <ArrowRight
                            weight="bold"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        )}
                      </span>
                    </div>

                    <div
                      className={cn(
                        'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pt-2 pr-4 text-[13.5px] leading-relaxed text-[#B6C4D8] lg:pr-6">
                          {item.description}
                        </p>

                        <div className="mt-3.5 aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#0F2038] lg:hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className={cn(
                              'h-full w-full object-cover transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                              isActive
                                ? 'scale-100 opacity-100 blur-0'
                                : 'scale-[1.06] opacity-0 blur-[6px]'
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Clean Full-Height Photography — Desktop only */}
            <div className="relative hidden overflow-hidden rounded-[18px] border border-[#DCE4F0] bg-[#0A1628] lg:col-span-6 lg:block lg:min-h-full">
              {BENEFIT_ITEMS.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.title}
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
      </div>
    </section>
  );
}
