import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/project-moradia.jpg',
    alt: 'Sistema fotovoltaico em estrutura de solo instalado pela W Upper Energy',
    title: 'Família Konrad · Galpões',
    subtitle: '16 módulos fotovoltaicos · Inversor 10 kW · Estrutura de Solo',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Geradores de energia e sistemas de backup para autonomia energética',
    title: 'Geradores & Autonomia',
    subtitle: 'Segurança energética contínua contra quedas da rede',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Usina solar empresarial e montagem industrial no Rio Grande do Sul',
    title: 'Montagem Industrial & Elétrica',
    subtitle: 'Projetos comerciais, industriais e redes de alta demanda',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Arquitetura solar integrada BIPV em coberturas e fachadas modernas',
    title: 'Arquitetura Solar BIPV',
    subtitle: 'Módulos integrados à estética do imóvel com alta eficiência',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Sistema fotovoltaico residencial instalado em cobertura inclinada',
    title: 'Fotovoltaico Residencial',
    subtitle: 'Geração própria de alto rendimento sob o sol do RS',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de painéis monocristalinos de alta potência da W Upper Energy',
    title: 'Alta Performance',
    subtitle: 'Módulos certificados com 25 anos de garantia de geração',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Engenharia técnica e comissionamento da W Upper Energy em Camaquã',
    title: 'Engenharia em Camaquã – RS',
    subtitle: 'Do diagnóstico no local à homologação na concessionária',
  },
  {
    src: '/images/gallery-rs-region.jpg',
    alt: 'Atuação da W Upper Energy em Camaquã, Costa Doce e Rio Grande do Sul',
    title: 'Costa Doce & Rio Grande do Sul',
    subtitle: 'Sede no Centro de Camaquã atendendo cidade e campo',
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
      aria-label="Galeria de frentes e instalações da W Upper Energy em Camaquã e RS"
      className="relative overflow-hidden bg-[#0B0C0B] py-8 text-[#F5F2EB] sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-bold tracking-tight text-[#F5F2EB] leading-[1.08] sm:text-3xl">
            No campo, na cidade e na indústria —{' '}
            <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
              energia de verdade.
            </span>
          </h2>
        </Reveal>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9FA49C]">
          <ArrowsHorizontal weight="regular" className="h-4 w-4 text-[#E5B83B]" />
          <span>Arraste ou clique numa imagem para ampliar</span>
        </div>
      </div>

      {/* Full-Bleed WebGL2 Liquid FlexCarousel */}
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
