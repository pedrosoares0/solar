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
      '18 anos de instalações elétricas, solares e de climatização (CAE 43222).',
  },
  {
    icon: ShieldCheck,
    title: 'Equipamentos de longa duração',
    detail:
      'Trabalhamos apenas com inversores, painéis e bombas de calor com garantia real.',
  },
  {
    icon: Wrench,
    title: 'Assistência técnica residente',
    detail:
      'Sede própria em Viseu para manutenção preventiva e suporte pós-venda rápido.',
  },
] as const;

export function AboutAndTestimonials() {
  return (
    <section
      id="sobre"
      className="flex min-h-[88dvh] flex-col justify-center bg-[#FCF7F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Portrait (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[#E5DDD2] bg-[#ECE4D8] shadow-[0_24px_60px_-34px_rgba(15,20,18,0.18)]">
              <img
                src="/images/about-engineering.jpg"
                alt="Engenheiro técnico da GeoSolar a monitorizar instalação fotovoltaica em Viseu"
                className="aspect-[4/4.6] w-full object-cover"
              />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/75 bg-[#FCF7F2]/92 px-4 py-3 text-xs text-[#0F1412] backdrop-blur-xl shadow-[0_10px_24px_-12px_rgba(15,20,18,0.2)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D9F056] text-[#0F1412]">
                    <Compass weight="fill" className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">Sede em Viseu</span>
                </div>
                <span className="font-mono text-[11px] text-[#55655D] tabular-nums">
                  40.687° N · 7.915° W
                </span>
              </div>
            </div>
          </Reveal>

          {/* Company Story & Pillars (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-5xl leading-[1.06]">
                Raízes em Viseu, rigor técnico em cada telhado.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4C5B53] sm:text-[17px] max-w-[60ch]">
                Fundada em fevereiro de 2008, a{' '}
                <strong className="font-semibold text-[#0F1412]">
                  {COMPANY.legalName}
                </strong>{' '}
                nasceu com um propósito claro: tornar a transição energética
                previsível, duradoura e adaptada ao clima da Beira Alta — dos
                verões quentes aos invernos exigentes.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: SNAPPY_EASE,
                    }}
                    className="flex items-start gap-4 rounded-2xl border border-[#E5DDD2] bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9F056] text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
                      <Icon weight="fill" className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#0F1412]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#4C5B53]">
                        {pillar.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
