import { motion } from 'motion/react';
import {
  Certificate,
  Compass,
  ShieldCheck,
  Wrench,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/geosolar';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';

const PILLARS = [
  {
    icon: Certificate,
    title: 'Equipa certificada desde 2008',
    detail:
      'Mais de 18 anos de instalações elétricas, solares e de climatização executadas com rigor técnico próprio.',
    meta: 'CAE 43222 · DGEG',
    illustration: '/images/battery-storage.png',
    illustrationAlt: 'Ilustração técnica de equipa certificada a instalar painéis solares',
  },
  {
    icon: ShieldCheck,
    title: 'Equipamentos de longa duração',
    detail:
      'Selecionamos apenas módulos fotovoltaicos, inversores híbridos e bombas de calor Tier-1 com garantia real.',
    meta: 'Garantia até 25 anos',
    illustration: '/images/commercial-solar.png',
    illustrationAlt: 'Ilustração técnica de módulos fotovoltaicos de elevada durabilidade',
  },
  {
    icon: Wrench,
    title: 'Assistência técnica residente',
    detail:
      'Sede própria em Viseu para manutenção preventiva, monitorização e suporte pós-venda rápido sem intermediários.',
    meta: 'Viseu & Região Centro',
    illustration: '/images/monitoring.png',
    illustrationAlt: 'Ilustração técnica de monitorização e acompanhamento técnico residente',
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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD2] bg-white px-3.5 py-1.5 text-xs font-medium text-[#2A3730]">
              <Compass weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
              <span>Sede em Viseu</span>
              <span className="text-[#C7BEB2]">·</span>
              <span className="font-mono text-[11px] text-[#65766C] tabular-nums">
                40.687° N, 7.915° W
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-5xl lg:text-[3.35rem] leading-[1.05]">
              Raízes em Viseu, rigor técnico em cada telhado.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.68] text-[#4C5B53] sm:text-[16.5px]">
              Fundada em fevereiro de 2008, a{' '}
              <strong className="font-semibold text-[#0F1412]">
                {COMPANY.legalName}
              </strong>{' '}
              nasceu com um propósito claro: tornar a transição energética
              previsível, duradoura e dimensionada para o clima real da Beira
              Alta — dos verões intensos aos invernos rigorosos.
            </p>
          </Reveal>
        </div>

        {/* Minimalist Framed 3-Column Pillar Cards with Architectural Line-Art Illustrations */}
        <div className="mt-11 rounded-[28px] border border-[#E9E1D6] bg-[#F3ECE3]/85 p-2.5 sm:p-3 lg:mt-14">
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
                  className="group flex flex-col justify-between rounded-[22px] border border-[#EAE2D8]/80 bg-white px-7 pt-7 pb-6 shadow-[0_8px_24px_-16px_rgba(15,20,18,0.12)] transition-[border-color,box-shadow] duration-200 hover:border-[#D9CFC2] hover:shadow-[0_14px_32px_-18px_rgba(15,20,18,0.16)] sm:px-8 sm:pt-8 sm:pb-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#D9F056] text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1.5px_0_rgba(15,20,18,0.12)]">
                        <Icon weight="bold" className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#7A8880]">
                        {pillar.meta}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-[1.45rem] font-medium tracking-tight text-[#0F1412] leading-[1.16] sm:text-[1.6rem]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5B6961]">
                      {pillar.detail}
                    </p>
                  </div>

                  {/* Clean Minimalist Line-Art Illustration */}
                  <div className="mt-8 flex h-[165px] w-full items-end justify-center sm:h-[185px]">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto max-w-[92%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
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
