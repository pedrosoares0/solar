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
    num: '01',
    icon: Certificate,
    title: 'Equipa certificada desde 2008',
    detail:
      'Mais de 18 anos de instalações elétricas, solares e de climatização executadas com rigor técnico próprio.',
    meta: 'CAE 43222 · DGEG',
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Equipamentos de longa duração',
    detail:
      'Selecionamos apenas módulos fotovoltaicos, inversores híbridos e bombas de calor Tier-1 com garantia real.',
    meta: 'Garantia até 25 anos',
  },
  {
    num: '03',
    icon: Wrench,
    title: 'Assistência técnica residente',
    detail:
      'Sede própria em Viseu para manutenção preventiva, monitorização e suporte pós-venda rápido sem intermediários.',
    meta: 'Viseu & Região Centro',
  },
] as const;

export function AboutAndTestimonials() {
  return (
    <section
      id="sobre"
      className="flex min-h-[76dvh] flex-col justify-center bg-[#FCF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Clean Full-Width Editorial Header (No Left Photo) */}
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

        {/* Optimized 3-Column Architectural Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: SNAPPY_EASE,
                }}
                className="flex flex-col justify-between rounded-[24px] border border-[#E5DDD2] bg-white p-7 shadow-[0_20px_50px_-38px_rgba(15,20,18,0.16)] transition-[border-color,box-shadow] duration-200 hover:border-[#D5CBBF] hover:shadow-[0_24px_56px_-34px_rgba(15,20,18,0.2)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9F056] text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),inset_0_-1.5px_0_rgba(15,20,18,0.12)]">
                      <Icon weight="fill" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#8A9790] tabular-nums">
                      {pillar.num}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-[#0F1412]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C5B53]">
                    {pillar.detail}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#EFE7DC] pt-4">
                  <span className="font-mono text-[11.5px] font-medium text-[#4A5E12]">
                    {pillar.meta}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
