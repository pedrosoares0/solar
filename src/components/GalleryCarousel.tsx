import { useEffect, useState } from 'react';
import { ArrowsHorizontal } from '@phosphor-icons/react';
import FlexCarousel, { type FlexCarouselItem } from './ui/FlexCarousel';
import { Reveal } from './ui/Primitives';

const GALLERY_ITEMS: FlexCarouselItem[] = [
  {
    src: '/images/project-industria.jpg',
    alt: 'Usina solar empresarial e rural de grande porte instalada pela Starlux',
    title: 'Granja Ovos Asi',
    subtitle: '350 módulos · 14.000 kWh/mês · Economia de R$ 8.300/mês',
  },
  {
    src: '/images/service-fotovoltaico.jpg',
    alt: 'Instalação solar institucional em cobertura inclinada no RS',
    title: 'Colégio Sinodal',
    subtitle: '90 módulos · 2.940 kWh/mês · Economia de R$ 2.320/mês',
  },
  {
    src: '/images/project-moradia.jpg',
    alt: 'Residência contemporânea equipada com energia solar fotovoltaica Starlux',
    title: 'Residência Regis Bender',
    subtitle: '20 módulos · 800 kWh/mês · Economia de R$ 632/mês',
  },
  {
    src: '/images/gallery-solar-detail.jpg',
    alt: 'Detalhe de painéis monocristalinos sob luz solar no Rio Grande do Sul',
    title: 'Redefort Sbardelotto',
    subtitle: '108 módulos · 4.300 kWh/mês · Economia de R$ 3.400/mês',
  },
  {
    src: '/images/about-engineering.jpg',
    alt: 'Engenheiro da equipe própria Starlux verificando desempenho solar',
    title: 'Equipe Própria Starlux',
    subtitle: 'Sem terceirizações · 100% avaliações 5 estrelas no Google',
  },
  {
    src: '/images/service-aerotermia.jpg',
    alt: 'Equipamentos de alta eficiência e acabamento limpo em residência',
    title: 'Pousada Mares do Sul',
    subtitle: 'Posicionamento solar preciso e acabamento impecável',
  },
  {
    src: '/images/service-climatizacao.jpg',
    alt: 'Check-up e manutenção preventiva de sistemas fotovoltaicos',
    title: 'Manutenção & Limpeza Técnica',
    subtitle: 'Limpeza de painéis e check-up completo de inversores e cabos',
  },
  {
    src: '/images/gallery-rs-region.jpg',
    alt: 'Atuação regional a partir de Novo Hamburgo para todo o Rio Grande do Sul',
    title: 'Novo Hamburgo & Todo o RS',
    subtitle: 'Centenas de projetos entregues em residências e empresas',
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
      aria-label="Galeria de cases e instalações da Starlux Energia Solar no RS"
      className="relative overflow-hidden bg-[#FCF7F2] py-8 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:px-10 lg:px-12">
        <Reveal>
          <h2 className="text-[1.6rem] font-medium tracking-tight text-[#0F1412] leading-[1.1] sm:text-3xl">
            No telhado, de Novo Hamburgo para todo o Rio Grande do Sul.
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
