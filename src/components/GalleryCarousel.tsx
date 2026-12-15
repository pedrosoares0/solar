import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/project-moradia.jpg',
    alt: 'Sistema de autoconsumo solar fotovoltaico para moradia na Margem Sul',
    title: 'Autoconsumo para Moradias',
    subtitle: 'Painéis solares de elevada eficiência sob o sol de Almada e Setúbal',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Sistema híbrido com armazenamento em baterias de lítio',
    title: 'Sistemas Híbridos & Baterias',
    subtitle: 'Energia solar acumulada de dia para utilização durante a noite',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Instalação solar fotovoltaica empresarial e quadros elétricos DGEG',
    title: 'Empresas & Quadros DGEG',
    subtitle: 'Projetos comerciais, quadros certificados e redes elétricas',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Soluções de climatização integradas com energia solar fotovoltaica',
    title: 'Climatização & Eficiência',
    subtitle: 'Conforto térmico eficiente alimentado pela sua produção solar',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação fotovoltaica limpa em cobertura inclinada',
    title: 'Montagem Limpa & Estanque',
    subtitle: 'Acabamento técnico rigoroso e cablagem protegida',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de módulos monocristalinos certificados pela Sunnyclouds',
    title: 'Módulos de Alta Eficiência',
    subtitle: 'Equipamentos certificados com 25 anos de garantia de produção',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Consultoria técnica e estudo de fatura elétrica Sunnyclouds',
    title: 'Consultoria de Fatura Solar',
    subtitle: 'Análise detalhada do consumo antes de cada orçamentação',
  },
  {
    src: '/images/gallery-rs-region.jpg',
    alt: 'Atuação da Sunnyclouds Energias Renováveis em Almada e Grande Lisboa',
    title: 'Almada, Margem Sul & Grande Lisboa',
    subtitle: 'Acompanhamento direto com sede no Pragal, Almada',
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
      aria-label="Galeria de frentes técnicas da Sunnyclouds Energias Renováveis"
      className="relative overflow-hidden bg-[#0A1628] py-8 text-white sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-bold tracking-tight text-white leading-[1.08] sm:text-3xl">
            Na moradia e na empresa —{' '}
            <span className="text-[#F2B705]">engenharia que dura.</span>
          </h2>
        </Reveal>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#94A6BF]">
          <ArrowsHorizontal weight="regular" className="h-4 w-4 text-[#F2B705]" />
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
