import { motion } from 'motion/react';
import {
  Gauge,
  Lightning,
  Wrench,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/clr';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';

const PILLARS = [
  {
    icon: Gauge,
    title: 'Dimensionamento & Engenharia Real',
    detail:
      'Estudo personalizado da conta de luz e do telhado para casas, sobrados, lojas, pavilhões, escritórios e indústrias com retorno comprovado.',
    meta: `CNPJ ${COMPANY.cnpj}`,
    illustration: '/images/battery-storage.png',
    illustrationAlt:
      'Ilustração técnica de dimensionamento solar fotovoltaico e economia energética',
  },
  {
    icon: Lightning,
    title: 'Instalação Elétrica & Homologação',
    detail:
      'Montagem de quadros, proteções CC/CA, aterramento, adequação de padrão, emissão de ART e aprovação completa na RGE ou CEEE Equatorial.',
    meta: 'RGE · CEEE Equatorial',
    illustration: '/images/commercial-solar.png',
    illustrationAlt:
      'Ilustração técnica de sistema solar fotovoltaico residencial e comercial',
  },
  {
    icon: Wrench,
    title: 'Base em Gravataí & Pós-Venda Próximo',
    detail:
      'Sede na Rua Olinda em Gravataí – RS, com atendimento ágil na Região Metropolitana, limpeza de módulos, manutenção preventiva e suporte técnico.',
    meta: 'Gravataí · Região Metrop.',
    illustration: '/images/monitoring.png',
    illustrationAlt:
      'Ilustração técnica de monitoramento de geração solar e suporte técnico',
  },
] as const;

export function AboutAndTestimonials() {
  return (
    <section
      id="sobre"
      className="flex min-h-[78dvh] flex-col justify-center bg-[#0B0C0B] py-16 text-[#F5F2EB] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Clean Full-Width Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.3rem] leading-[1.04]">
              Base em Gravataí,{' '}
              <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
                engenharia solar
              </span>{' '}
              e atendimento direto.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.6] text-[#9FA49C] sm:text-[16.5px] sm:leading-[1.68]">
              <span className="sm:hidden">
                Sede na Rua Olinda em Gravataí – RS, levando energia solar
                residencial e empresarial com projeto, instalação e homologação
                completa.
              </span>
              <span className="hidden sm:inline">
                Com base na Rua Olinda em Gravataí – RS, a{' '}
                <strong className="font-semibold text-[#FCE08B]">
                  {COMPANY.brand}
                </strong>{' '}
                atende Gravataí, Cachoeirinha, Porto Alegre e Região
                Metropolitana com dimensionamento honesto, instalação elétrica
                segura, homologação na concessionária e pós-venda próximo.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Framed Dark Obsidian 3-Column Pillar Cards with Luminous Line-Art Blueprints */}
        <div className="mt-10 rounded-[28px] border border-[#E5B83B]/18 bg-[#121311] p-2.5 sm:p-3 lg:mt-12">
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
                  className="group flex flex-col justify-between rounded-[22px] border border-[#E5B83B]/15 bg-[#161715] px-6 pt-6 pb-4 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-200 hover:border-[#E5B83B]/45 hover:shadow-[0_18px_40px_-20px_rgba(229,184,59,0.22)] sm:px-7 sm:pt-7 sm:pb-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#FCE08B] to-[#C69214] text-[#0B0C0B] shadow-[0_0_16px_rgba(229,184,59,0.3)]">
                        <Icon weight="bold" className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#9FA49C]">
                        {pillar.meta}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[1.45rem] font-bold tracking-tight text-[#F5F2EB] leading-[1.14] sm:text-[1.6rem]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[#9FA49C] sm:line-clamp-none sm:text-[14.5px] sm:leading-[1.58]">
                      {pillar.detail}
                    </p>
                  </div>

                  {/* Inverted Luminous Blueprint Line-Art over Dark Carbon */}
                  <div className="mt-4 flex h-[200px] w-full items-end justify-center sm:h-[230px]">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-full max-w-[98%] object-contain invert mix-blend-screen opacity-85 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:opacity-100"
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
