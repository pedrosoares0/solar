import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Gauge,
  Lightning,
  PlugCharging,
  Storefront,
  Wrench,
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
  icon: typeof Gauge;
}

const BENEFIT_ITEMS: BenefitSolutionItem[] = [
  {
    id: 'fotovoltaico',
    title: 'Autoconsumo Solar Fotovoltaico',
    description:
      'Unidades de produção para autoconsumo (UPAC) chave na mão, sem contratos nem mensalidades, com módulos de vida útil superior a 25 anos.',
    image: '/images/service-fotovoltaico.jpg',
    icon: Gauge,
  },
  {
    id: 'carregadores-ve',
    title: 'Carregadores de Veículos Elétricos',
    description:
      'Comercialização e instalação de carregadores fixos ou portáteis (2 kW a 120 kW) das marcas Wallbox, Volt-E, Solax e Schneider.',
    image: '/images/project-moradia.jpg',
    icon: PlugCharging,
  },
  {
    id: 'baterias',
    title: 'Baterias & Armazenamento Solar',
    description:
      'Inversores híbridos com ou sem baterias para aproveitar a produção solar também à noite e maximizar a sua autonomia energética.',
    image: '/images/service-aerotermia.jpg',
    icon: BatteryCharging,
  },
  {
    id: 'eletricidade',
    title: 'Serviços de Eletricidade & Certificações',
    description:
      'Instalações elétricas, remodelações, aumento de potência, certificações técnicas e resolução de avarias em casas e empresas.',
    image: '/images/service-climatizacao.jpg',
    icon: Lightning,
  },
  {
    id: 'loja',
    title: 'Loja Online & Comércio Técnico',
    description:
      'Compre painéis solares, carregadores V.E. e iluminação solar com ou sem instalação — incluímos apoio técnico ao seu eletricista.',
    image: '/images/project-industria.jpg',
    icon: Storefront,
  },
  {
    id: 'chave-na-mao',
    title: 'Chave na Mão & Registo DGEG',
    description:
      'Estudo técnico gratuito (físico ou virtual), análise de retorno do investimento, instalação certificada e contacto direto com a equipa.',
    image: '/images/about-engineering.jpg',
    icon: Wrench,
  },
];

export function SolutionsStage({ onSelectService }: SolutionsStageProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="solucoes"
      className="relative flex min-h-[92dvh] flex-col justify-center bg-[#FCF7F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.6rem] leading-[1.06]">
            Energia solar e mobilidade elétrica na vantagem, sempre.
          </h2>
          <p className="hidden max-w-md text-[14.5px] leading-relaxed text-[#4C5B53] sm:block">
            Soluções completas de painéis solares fotovoltaicos, baterias,
            carregadores V.E. e eletricidade executadas pela Solar EcoCharge em
            Vila Verde, Braga e todo o país.
          </p>
        </Reveal>

        {/* Solaris Benefits-inspired Split Architectural Showcase */}
        <div className="mt-7 rounded-[28px] border border-[#E8E0D5] bg-[#F3EFE8] p-2.5 sm:p-3">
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
                      'group w-full rounded-[16px] bg-white px-5 py-3.5 text-left transition-[box-shadow,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F57A23]',
                      isActive
                        ? 'shadow-[0_12px_28px_-20px_rgba(15,20,18,0.22)] ring-1 ring-[#0F1412]/8'
                        : 'hover:bg-[#FDFBF8]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200',
                            isActive
                              ? 'bg-[#F57A23] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                              : 'bg-transparent text-[#2B3730] group-hover:bg-[#F5EFE7]'
                          )}
                        >
                          <Icon weight="regular" className="h-[18px] w-[18px]" />
                        </span>
                        <span className="font-display text-[15.5px] font-medium tracking-[-0.015em] text-[#0F1412] sm:text-[16.5px]">
                          {item.title}
                        </span>
                      </div>

                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                          isActive
                            ? 'text-[#0F1412]'
                            : 'text-[#6A7770] group-hover:text-[#0F1412]'
                        )}
                        aria-hidden="true"
                      >
                        {isActive ? (
                          <ArrowUpRight weight="regular" className="h-4 w-4" />
                        ) : (
                          <ArrowRight
                            weight="regular"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        )}
                      </span>
                    </div>

                    {/* Smooth pure-CSS grid-row accordion expansion matching FAQ */}
                    <div
                      className={cn(
                        'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pt-2 pr-4 text-[13.5px] leading-relaxed text-[#55645C] lg:pr-6">
                          {item.description}
                        </p>

                        {/* Mobile-only inline photo right below its respective solution */}
                        <div className="mt-3.5 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#E8E0D5] lg:hidden">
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

            {/* Right Clean Full-Height Architectural Photography — Desktop only (inline per item on mobile) */}
            <div className="relative hidden overflow-hidden rounded-[20px] bg-[#E8E0D5] lg:col-span-6 lg:block lg:min-h-full">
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
