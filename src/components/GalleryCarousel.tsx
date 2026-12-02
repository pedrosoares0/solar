import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/gallery-viseu-city.jpg',
    alt: 'Vista panorâmica sobre a cidade de Viseu e a Beira Alta',
    title: 'Viseu & Beira Alta',
    subtitle: 'Mais de 2.500 horas de sol por ano na nossa região',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação solar fotovoltaica residencial em telhado português',
    title: 'Fotovoltaico Residencial',
    subtitle: 'Integração limpa em cobertura inclinada · Tier-1',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Cobertura solar empresarial numa adega da região do Dão',
    title: 'Unidade Agroindustrial no Dão',
    subtitle: '48 kWp para autoconsumo empresarial',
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
    title: 'Aerotermia & Solar Térmico',
    subtitle: 'Águas quentes e piso radiante classe A+++',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Sala contemporânea com climatização oculta silenciosa',
    title: 'Climatização Silenciosa',
    subtitle: 'Conforto invisível integrado na arquitetura',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Técnico da GeoSolar a acompanhar desempenho de instalação em Viseu',
    title: 'Acompanhamento Técnico',
    subtitle: 'Equipa certificada residente em Viseu desde 2008',
  },
];

export function GalleryCarousel() {
  return (
    <section
      aria-label="Galeria de instalações e região de Viseu"
      className="relative overflow-hidden bg-[#FCF7F2] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-2xl font-medium tracking-tight text-[#0F1412] sm:text-3xl">
            No terreno, entre Viseu e cada instalação.
          </h2>
        </Reveal>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5B6B62]">
          <ArrowsHorizontal weight="regular" className="h-4 w-4 text-[#0F1412]" />
          <span>Arraste ou clique numa imagem para ampliar</span>
        </div>
      </div>

      {/* Full-Bleed WebGL2 Liquid FlexCarousel (8 curated photos) */}
      <div className="relative mt-4 h-[460px] w-full sm:h-[540px] lg:h-[580px]">
        <FlexCarousel
          items={GALLERY_ITEMS}
          preset="liquid"
          intro="rise"
          fit="landscape"
          cardHeight={0.56}
          gap={18}
          radius={18}
          squeeze={0.2}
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
