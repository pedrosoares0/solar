import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Buildings,
  Drop,
  Flame,
  HouseLine,
  Lightning,
  Wind,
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
    id: 'fotovoltaico',
    title: 'Energia Solar Fotovoltaica & Autoconsumo',
    description:
      'Painéis solares dimensionados ao consumo real da sua moradia ou empresa, com opção de baterias híbridas, monitorização e registo DGEG.',
    image: '/images/service-fotovoltaico.jpg',
    icon: HouseLine,
  },
  {
    id: 'solar-termico',
    title: 'Coletores Solares Térmicos & AQS',
    description:
      'Sistemas solares térmicos de alto rendimento para aquecimento de águas quentes sanitárias, reduzindo drasticamente o consumo de gás ou eletricidade.',
    image: '/images/project-moradia.jpg',
    icon: Drop,
  },
  {
    id: 'bombas-calor',
    title: 'Bombas de Calor & Aquecimento Central',
    description:
      'Equipamentos de elevada eficiência energética para aquecimento ambiente e AQS — soluções elegantes, silenciosas e elegíveis para apoios.',
    image: '/images/service-aerotermia.jpg',
    icon: Flame,
  },
  {
    id: 'climatizacao',
    title: 'Ar Condicionado, Ventilação & AVAC',
    description:
      'Comercialização, instalação e manutenção de climatização e refrigeração por técnicos certificados para o manuseamento de gases fluorados.',
    image: '/images/service-climatizacao.jpg',
    icon: Wind,
  },
  {
    id: 'eletrica',
    title: 'Instalações Elétricas & Telecomunicações',
    description:
      'Execução e certificação de instalações elétricas (CAE 43210), quadros de proteção, redes interiores e infraestrutura técnica para edifícios.',
    image: '/images/project-industria.jpg',
    icon: Lightning,
  },
  {
    id: 'apoios-manutencao',
    title: 'Projetos, Apoios & Manutenção Técnica',
    description:
      'Fornecedor elegível em programas de eficiência energética (Fundo Ambiental), com assistência técnica e manutenção preventiva em Coimbra.',
    image: '/images/about-engineering.jpg',
    icon: Buildings,
  },
];

export function SolutionsStage({ onSelectService }: SolutionsStageProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="solucoes"
      className="gold-grid-bg relative flex min-h-[92dvh] flex-col justify-center bg-[#0B0C0B] py-14 text-[#F5F2EB] sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-[2.7rem] leading-[1.04]">
            Solar, elétrica e{' '}
            <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
              climatização
            </span>{' '}
            numa só equipa.
          </h2>
          <p className="hidden max-w-md text-[14.5px] leading-relaxed text-[#9FA49C] sm:block">
            Do autoconsumo fotovoltaico e coletores térmicos às bombas de calor,
            ar condicionado certificado e instalações elétricas em Coimbra.
          </p>
        </Reveal>

        {/* Bold Obsidian + Metallic Gold Split Showcase */}
        <div className="mt-7 rounded-[28px] border border-[#E5B83B]/18 bg-[#121311] p-2.5 shadow-[0_32px_70px_-34px_rgba(0,0,0,0.85)] sm:p-3">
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
                      'group w-full rounded-[16px] border px-5 py-3.5 text-left transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B83B]',
                      isActive
                        ? 'border-[#E5B83B]/45 bg-[#1B1D19] shadow-[0_14px_34px_-22px_rgba(229,184,59,0.28)]'
                        : 'border-white/[0.06] bg-[#161715] hover:border-[#E5B83B]/25 hover:bg-[#1A1C18]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200',
                            isActive
                              ? 'bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_0_16px_rgba(229,184,59,0.35)]'
                              : 'bg-white/[0.06] text-[#D8DCD5] group-hover:text-[#FCE08B]'
                          )}
                        >
                          <Icon weight="bold" className="h-[17px] w-[17px]" />
                        </span>
                        <span
                          className={cn(
                            'font-display text-[15.5px] font-semibold tracking-[-0.015em] transition-colors sm:text-[16.5px]',
                            isActive ? 'text-[#F5F2EB]' : 'text-[#D6D9D2]'
                          )}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                          isActive
                            ? 'text-[#E5B83B]'
                            : 'text-[#7C827A] group-hover:text-[#E5B83B]'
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
                        <p className="pt-2 pr-4 text-[13.5px] leading-relaxed text-[#A3A8A0] lg:pr-6">
                          {item.description}
                        </p>

                        <div className="mt-3.5 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#0E100E] lg:hidden">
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
            <div className="relative hidden overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0E100E] lg:col-span-6 lg:block lg:min-h-full">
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
