import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação solar fotovoltaica residencial em cobertura inclinada',
    title: 'Fotovoltaico Residencial',
    subtitle: 'Autoconsumo solar dimensionado para moradias em Coimbra',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Bomba de calor e sistema de águas quentes sanitárias de alta eficiência',
    title: 'Bombas de Calor & AQS',
    subtitle: 'Aquecimento eficiente de águas e ambiente o ano inteiro',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Climatização e ar condicionado instalados por equipa certificada em gases fluorados',
    title: 'Climatização Certificada',
    subtitle: 'Ar condicionado e ventilação com certificação em gases fluorados',
  },
  {
    src: '/images/project-moradia.jpg',
    alt: 'Moradia equipada com painéis solares e soluções térmicas integradas',
    title: 'Coletores Solares Térmicos',
    subtitle: 'Energia solar térmica para redução direta da fatura energética',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Instalação elétrica e central fotovoltaica empresarial na Região Centro',
    title: 'Empresas & Instalações Elétricas',
    subtitle: 'CAE 43210 · Quadros, redes e autoconsumo comercial',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de módulos monocristalinos de elevado rendimento',
    title: 'Máxima Eficiência',
    subtitle: 'Equipamentos certificados e elegíveis para apoios Fundo Ambiental',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Engenharia técnica, comissionamento e assistência EnergiCoimbra',
    title: 'Assistência em Coimbra',
    subtitle: 'Do estudo da fatura à manutenção preventiva local',
  },
  {
    src: '/images/gallery-rs-region.jpg',
    alt: 'Atuação EnergiCoimbra em Coimbra e Região Centro de Portugal',
    title: 'Coimbra & Região Centro',
    subtitle: 'Sede em 3020-096 Coimbra com resposta técnica próxima',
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
      aria-label="Galeria de frentes e soluções EnergiCoimbra em Coimbra"
      className="relative overflow-hidden bg-[#010232] py-8 text-[#F4F8F8] sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-bold tracking-tight text-[#F4F8F8] leading-[1.08] sm:text-3xl">
            No telhado, no quadro e na climatização —{' '}
            <span className="bg-gradient-to-r from-[#EFF6F6] via-[#CCDADB] to-[#8FA5A8] bg-clip-text text-transparent">
              rigor em Coimbra.
            </span>
          </h2>
        </Reveal>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9AA7BD]">
          <ArrowsHorizontal weight="regular" className="h-4 w-4 text-[#CCDADB]" />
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
