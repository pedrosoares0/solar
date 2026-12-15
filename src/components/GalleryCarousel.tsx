import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/project-moradia.jpg',
    alt: 'Sistema fotovoltaico residencial dimensionado pela CLR Energia Solar',
    title: 'Energia Solar Residencial',
    subtitle: 'Redução de até 90% na conta de luz em casas e sobrados',
  },
  {
    src: '/images/project-industria.jpg',
    alt: 'Energia solar comercial e empresarial em pavilhões e indústrias no RS',
    title: 'Comercial & Empresarial',
    subtitle: 'Sistemas para lojas, pavilhões, escritórios e indústrias',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Dimensionamento e engenharia fotovoltaica da CLR Energia Solar em Gravataí',
    title: 'Dimensionamento & Engenharia',
    subtitle: 'Estudo personalizado do consumo e da estrutura do telhado',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Instalação elétrica, proteções CC/CA e adequação de padrão fotovoltaico',
    title: 'Instalação Elétrica & Padrão',
    subtitle: 'Quadros, proteções CC/CA, aterramento e normas técnicas',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Painéis fotovoltaicos de alto rendimento instalados em telhado residencial',
    title: 'Homologação Completa',
    subtitle: 'Projeto técnico, ART e aprovação junto à RGE / CEEE Equatorial',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de módulos monocristalinos de alta eficiência da CLR Energia Solar',
    title: 'Módulos de Alto Rendimento',
    subtitle: 'Equipamentos selecionados com até 25 anos de garantia de geração',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Manutenção preventiva, limpeza de módulos e suporte técnico fotovoltaico',
    title: 'Manutenção & Limpeza Técnica',
    subtitle: 'Inspeção de módulos, inversores e desempenho contínuo',
  },
  {
    src: '/images/gallery-rs-region.jpg',
    alt: 'Atuação da CLR Energia Solar em Gravataí, Cachoeirinha e Porto Alegre',
    title: 'Gravataí & Região Metropolitana',
    subtitle: 'Atendimento próximo em Gravataí, Cachoeirinha, Porto Alegre e entorno',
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
      aria-label="Galeria de soluções da CLR Energia Solar em Gravataí e Região Metropolitana do RS"
      className="relative overflow-hidden bg-[#0B0C0B] py-8 text-[#F5F2EB] sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-bold tracking-tight text-[#F5F2EB] leading-[1.08] sm:text-3xl">
            Residências, comércios e empresas —{' '}
            <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
              energia solar que entrega.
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
