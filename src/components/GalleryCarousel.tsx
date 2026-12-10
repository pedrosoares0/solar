import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação solar fotovoltaica residencial em telhado português',
    title: 'Painéis Solares Fotovoltaicos',
    subtitle: 'Instalação em todo o país por técnicos qualificados',
  },
  {
    src: '/images/project-moradia.jpg',
    alt: 'Moradia contemporânea com inversor híbrido e bateria de lítio',
    title: 'Inversores Híbridos & Baterias',
    subtitle: 'Armazenamento inteligente para autonomia dia e noite',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Bomba de calor e sistema solar térmico termossifão',
    title: 'Bombas de Calor & Termossifão',
    subtitle: 'Águas quentes sanitárias e aquecimento de baixo consumo',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Ambiente interior confortável com ar condicionado e climatização eficiente',
    title: 'Ar Condicionado & Conforto',
    subtitle: 'Climatização residencial e comercial para todo o ano',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Cobertura solar fotovoltaica empresarial de elevada potência',
    title: 'Autoconsumo Empresarial',
    subtitle: 'Redução direta de custos energéticos para empresas',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de painéis monocristalinos sob luz solar direta',
    title: 'Alta Eficiência Fotovoltaica',
    subtitle: 'Módulos selecionados com 25 anos de garantia linear',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Equipa técnica BestSol em acompanhamento e verificação de sistema solar',
    title: 'Equipa com Larga Experiência',
    subtitle: 'Rigor técnico desde o estudo ao acompanhamento pós-obra',
  },
  {
    src: '/images/gallery-portugal-region.jpg',
    alt: 'Atuação da BestSol Energias Renováveis em todo o território nacional',
    title: 'Instalação em Todo o País',
    subtitle: 'De norte a sul de Portugal com apoio direto',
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
      aria-label="Galeria de soluções BestSol Energias Renováveis"
      className="relative overflow-hidden bg-[#FCF7F2] py-8 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-medium tracking-tight text-[#111311] leading-[1.1] sm:text-3xl">
            No terreno, com instalações de norte a sul do país.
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
