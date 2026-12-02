import { motion } from 'motion/react';
import {
  Certificate,
  Compass,
  Quotes,
  ShieldCheck,
  Wrench,
} from '@phosphor-icons/react';
import { COMPANY, TESTIMONIALS } from '../data/geosolar';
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
    <section id="sobre" className="bg-[#FCF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Split Editorial Story */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Portrait (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[#E5DDD2] bg-[#ECE4D8] shadow-[0_24px_60px_-34px_rgba(15,20,18,0.18)]">
              <img
                src="/images/about-engineering.jpg"
                alt="Engenheiro técnico da GeoSolar a monitorizar instalação fotovoltaica em Viseu"
                className="aspect-[3/4] w-full object-cover"
              />

              {/* Light Frosted Coordinates Badge (Zero Black Fill) */}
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
              <p className="mt-5 text-base leading-relaxed text-[#4C5B53] sm:text-lg max-w-[58ch]">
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
                    className="flex items-start gap-4 rounded-2xl border border-[#E5DDD2] bg-white p-4.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9F056] text-[#0F1412]">
                      <Icon weight="fill" className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#0F1412]">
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

        {/* Client Testimonials Strip */}
        <div className="mt-20 border-t border-[#E5DDD2] pt-16 sm:mt-24">
          <Reveal className="max-w-xl">
            <h3 className="text-2xl font-medium tracking-tight text-[#0F1412] sm:text-3xl">
              Quem instalou com a GeoSolar recomenda.
            </h3>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: SNAPPY_EASE,
                }}
                className="flex flex-col justify-between rounded-[24px] border border-[#E5DDD2] bg-white p-6 shadow-[0_16px_40px_-32px_rgba(15,20,18,0.14)]"
              >
                <div>
                  <Quotes
                    weight="fill"
                    className="h-6 w-6 text-[#FF7A00]/80"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-[15px] leading-relaxed text-[#1E2B24]">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#EFE7DC] pt-4">
                  <div className="text-sm font-semibold text-[#0F1412]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#65766C]">
                    {item.role} · {item.location}
                  </div>
                  <span className="mt-2.5 inline-block rounded-full bg-[#D9F056]/55 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1D2806]">
                    {item.system}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
