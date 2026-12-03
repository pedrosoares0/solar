import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/gallery-beira-region.jpg',
    alt: 'Vista panorâmica sobre a Beira Interior e região de Castelo Branco',
    title: 'Castelo Branco & Beira Interior',
    subtitle: 'Mais de 2.700 horas de sol por ano na nossa região',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação solar fotovoltaica residencial em telhado português',
    title: 'Fotovoltaico Residencial',
    subtitle: 'Integração limpa em cobertura inclinada · Tier-1',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Cobertura solar empresarial de minigeração SpeedSun',
    title: 'Minigeração Aves e Reis',
    subtitle: 'Produção solar empresarial & venda à rede',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de painéis monocristalinos all-black sob luz solar',
    title: 'Precisão Fotovoltaica',
    subtitle: 'Módulos monocristalinos com 25 anos de garantia',
  },
  {
    src: '/images/project-moradia.jpg',
    alt: 'Moradia contemporânea com bateria de lítio e carregador EV',
    title: 'Autonomia 24h & Mobilidade',
    subtitle: 'Armazenamento em lítio + posto de carregamento EV',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Unidade exterior de bomba de calor aerotérmica em nicho arquitetónico',
    title: 'Solar Térmico & Aerotermia',
    subtitle: 'Águas quentes e conforto térmico classe A+++',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Espaço contemporâneo com soluções térmicas integradas',
    title: 'Sistemas Isolados & Eficiência',
    subtitle: 'Energia autónoma para habitações e quintas',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Técnico da SpeedSun a acompanhar desempenho de instalação em Castelo Branco',
    title: 'Acompanhamento Técnico',
    subtitle: 'Equipa especializada em energias renováveis desde 2011',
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
      aria-label="Galeria de instalações e região de Castelo Branco"
      className="relative overflow-hidden bg-[#FCF7F2] py-8 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-medium tracking-tight text-[#0F1412] leading-[1.1] sm:text-3xl">
            No terreno, entre Castelo Branco e cada instalação.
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
