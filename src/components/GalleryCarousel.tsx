import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/gallery-minho-region.jpg',
    alt: 'Paisagem luminosa sobre o vale do Minho e distrito de Braga',
    title: 'Vila Verde & Distrito de Braga',
    subtitle: 'Sede no Minho com instalações em todo o país',
  },
  {
    src: '/images/ecocharge-ev-home.jpg',
    alt: 'Moradia contemporânea no Minho com carregador de veículos elétricos, bateria e painéis solares',
    title: 'Carregadores V.E. & Solar',
    subtitle: 'Wallbox, Volt-E, Solax Smart e Schneider · 2 a 120 kW',
  },
  {
    src: '/images/ecocharge-solar-roof.jpg',
    alt: 'Instalação solar fotovoltaica residencial em moradia portuguesa no Minho',
    title: 'Fotovoltaico Residencial',
    subtitle: 'UPAC chave na mão · Sem contratos nem mensalidades',
  },
  {
    src: '/images/ecocharge-ev-closeup.jpg',
    alt: 'Detalhe de carregador wallbox inteligente com gestão dinâmica de carga ligado a veículo elétrico',
    title: 'Gestão Dinâmica de Carga',
    subtitle: 'Carrega sem ultrapassar a potência contratada',
  },
  {
    src: '/images/ecocharge-ev-business.jpg',
    alt: 'Estacionamento empresarial com cobertura solar fotovoltaica e postos de carregamento rápido V.E.',
    title: 'Empresas & Carregamento Rápido',
    subtitle: 'Postos AC/DC até 120 kW e autoconsumo empresarial',
  },
  {
    src: '/images/project-moradia.jpg',
    alt: 'Inversor híbrido, bateria modular de lítio e quadro elétrico certificado',
    title: 'Baterias & Quadros Elétricos',
    subtitle: 'Armazenamento solar, remodelações e certificações',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de módulos monocristalinos sob luz solar direta',
    title: 'Durabilidade & Rendimento',
    subtitle: 'Vida útil superior a 25 anos e retorno > 15%/ano',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Equipa técnica Solar EcoCharge em estudo e acompanhamento de obra',
    title: 'Acompanhamento Direto',
    subtitle: 'Técnicos certificados pela DGEG em Vila Verde e Braga',
  },
];

export function GalleryCarousel() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 639px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section
      aria-label="Galeria de soluções e região de Vila Verde e Braga"
      className="relative overflow-hidden bg-[#FCF7F2] py-8 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-medium tracking-tight text-[#0F1412] leading-[1.1] sm:text-3xl">
            No terreno, entre Vila Verde, Braga e cada instalação.
          </h2>
        </Reveal>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5B6B62]">
          <ArrowsHorizontal weight="regular" className="h-4 w-4 text-[#0F1412]" />
          <span>Arraste ou clique numa imagem para ampliar</span>
        </div>
      </div>

      {/* Full-Bleed WebGL2 Liquid FlexCarousel — portrait & gentler bend on mobile, unchanged on desktop */}
      <div className="relative -mt-2 h-[440px] w-full sm:mt-4 sm:h-[540px] lg:h-[580px]">
        <FlexCarousel
          items={GALLERY_ITEMS}
          preset="liquid"
          intro="rise"
          fit={isMobile ? 'portrait' : 'landscape'}
          cardHeight={isMobile ? 0.64 : 0.56}
          gap={isMobile ? 14 : 18}
          radius={isMobile ? 16 : 18}
          bend={isMobile ? 0.13 : undefined}
          reach={isMobile ? 0.5 : undefined}
          dispersion={isMobile ? 0.14 : undefined}
          squeeze={isMobile ? 0.12 : 0.2}
          focusOnClick
          captions
          autoplay
          interval={4.5}
          captureWheel={false}
        />
      </div>
    </section>
  );
}
