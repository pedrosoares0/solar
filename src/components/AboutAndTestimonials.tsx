import { motion } from 'motion/react';
import {
  Certificate,
  ShieldCheck,
  Wrench,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/bestsol';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';

const PILLARS = [
  {
    icon: Certificate,
    title: 'Equipa com larga experiência',
    detail:
      'A BestSol é uma empresa jovem apoiada por técnicos altamente qualificados e com vasta experiência em painéis solares e climatização.',
    meta: 'Técnicos Qualificados',
    illustration: '/images/battery-storage.png',
    illustrationAlt: 'Ilustração técnica de equipa experiente a instalar painéis solares',
  },
  {
    icon: ShieldCheck,
    title: 'Energia solar & climatização completa',
    detail:
      'Fotovoltaico com ou sem baterias, bombas de calor, termossifão, ar condicionado, salamandras, recuperadores e radiadores num só parceiro.',
    meta: 'Soluções 360°',
    illustration: '/images/commercial-solar.png',
    illustrationAlt: 'Ilustração técnica de módulos fotovoltaicos e eficiência energética',
  },
  {
    icon: Wrench,
    title: 'Instalação em todo o país',
    detail:
      'Levamos a mesma exigência técnica, cumprimento de prazos e contacto direto (+351 962 167 607) a clientes de norte a sul de Portugal.',
    meta: 'Cobertura Nacional',
    illustration: '/images/monitoring.png',
    illustrationAlt: 'Ilustração técnica de acompanhamento e suporte ao cliente',
  },
] as const;

export function AboutAndTestimonials() {
  return (
    <section
      id="sobre"
      className="flex min-h-[78dvh] flex-col justify-center bg-[#FCF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Clean Full-Width Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-3xl font-medium tracking-tight text-[#111311] sm:text-5xl lg:text-[3.35rem] leading-[1.05]">
              Energia jovem, experiência real em cada telhado.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.6] text-[#4C5B53] sm:text-[16.5px] sm:leading-[1.68]">
              <span className="sm:hidden">
                Uma empresa jovem com uma equipa de larga experiência em painéis
                solares e climatização — com instalação em todo o país.
              </span>
              <span className="hidden sm:inline">
                A{' '}
                <strong className="font-semibold text-[#111311]">
                  {COMPANY.legalName}
                </strong>{' '}
                é uma empresa jovem que conta com uma equipa com larga
                experiência em painéis solares, baterias, bombas de calor e
                climatização — executando instalações em todo o país com
                técnicos altamente qualificados.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Minimalist Framed 3-Column Pillar Cards with Architectural Line-Art Illustrations */}
        <div className="mt-10 rounded-[28px] border border-[#E9E1D6] bg-[#F3ECE3]/85 p-2.5 sm:p-3 lg:mt-12">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 sm:gap-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.07,
                    ease: SNAPPY_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-[22px] border border-[#EAE2D8]/80 bg-white px-6 pt-6 pb-4 shadow-[0_8px_24px_-16px_rgba(15,20,18,0.12)] transition-[border-color,box-shadow] duration-200 hover:border-[#D9CFC2] hover:shadow-[0_14px_32px_-18px_rgba(15,20,18,0.16)] sm:px-7 sm:pt-7 sm:pb-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#F2CE00] text-[#111311] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1.5px_0_rgba(138,104,0,0.22)]">
                        <Icon weight="bold" className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#7A8880]">
                        {pillar.meta}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[1.45rem] font-medium tracking-tight text-[#0F1412] leading-[1.16] sm:text-[1.6rem]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[#5B6961] sm:line-clamp-none sm:text-[14.5px] sm:leading-[1.58]">
                      {pillar.detail}
                    </p>
                  </div>

                  {/* Larger Minimalist Line-Art Illustration with Tight Whitespace */}
                  <div className="mt-4 flex h-[200px] w-full items-end justify-center sm:h-[230px]">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-full max-w-[98%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
