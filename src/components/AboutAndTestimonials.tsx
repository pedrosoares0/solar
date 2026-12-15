import { motion } from 'motion/react';
import {
  Buildings,
  Certificate,
  MapPinLine,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/sunnyclouds';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';

const PILLARS = [
  {
    icon: Certificate,
    title: 'Técnico Qualificado DGEG',
    detail:
      'Liderança técnica de Paulo Jorge Filipe, com formação na Escola Secundária Emídio Navarro (Almada) e qualificação oficial perante a DGEG para instalações elétricas e solares.',
    meta: `NIF ${COMPANY.nif}`,
    illustration: '/images/battery-storage.png',
    illustrationAlt:
      'Ilustração técnica de sistema solar fotovoltaico e armazenamento com baterias',
  },
  {
    icon: Buildings,
    title: 'Experiência em Grandes Obras Nacionais',
    detail:
      'Percurso elétrico forjado em infraestruturas de referência em Portugal — Hospital das Descobertas, Oceanário, ETARs, centrais geotérmicas e Siderurgia Nacional.',
    meta: 'Solar desde 2017 · Fundada em 2021',
    illustration: '/images/commercial-solar.png',
    illustrationAlt:
      'Ilustração técnica de instalação solar fotovoltaica empresarial e residencial',
  },
  {
    icon: MapPinLine,
    title: 'Sede no Pragal, Almada',
    detail:
      'Acompanhamento de proximidade em toda a Margem Sul, Distrito de Setúbal e Grande Lisboa — da análise inicial da fatura à manutenção preventiva.',
    meta: 'Almada · Margem Sul & Lisboa',
    illustration: '/images/monitoring.png',
    illustrationAlt:
      'Ilustração técnica de monitorização energética e acompanhamento pós-instalação',
  },
] as const;

export function AboutAndTestimonials() {
  return (
    <section
      id="sobre"
      className="flex min-h-[78dvh] flex-col justify-center bg-white py-16 text-[#0A1628] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        {/* Clean Full-Width Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1628] sm:text-5xl lg:text-[3.3rem] leading-[1.04]">
              Rigor de grandes obras elétricas,{' '}
              <span className="text-[#C48F00]">agora no seu telhado.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.6] text-[#475569] sm:text-[16.5px] sm:leading-[1.68]">
              <span className="sm:hidden">
                Fundada por {COMPANY.founder} em Almada, com foco em energia
                solar desde 2017 e qualificação técnica DGEG.
              </span>
              <span className="hidden sm:inline">
                Com sede no Pragal, Almada, a{' '}
                <strong className="font-semibold text-[#0A1628]">
                  {COMPANY.brandFull}
                </strong>{' '}
                nasceu da experiência de{' '}
                <strong className="font-semibold text-[#0A1628]">
                  {COMPANY.founder}
                </strong>{' '}
                em grandes obras elétricas em Portugal — dedicada à energia
                solar desde 2017 e constituída em 2021 para entregar
                instalações seguras, limpas e rentáveis.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Crisp White Frame with Soft Architectural Cards & Multiply Line-Art */}
        <div className="mt-10 rounded-[24px] border border-[#DCE4F0] bg-[#F4F7FB] p-2.5 sm:p-3 lg:mt-12">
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
                  className="group flex flex-col justify-between rounded-[20px] border border-[#DCE4F0] bg-white px-6 pt-6 pb-4 transition-[border-color] duration-200 hover:border-[#0A1628]/35 sm:px-7 sm:pt-7 sm:pb-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0A1628] text-[#F2B705]">
                        <Icon weight="bold" className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#52647D]">
                        {pillar.meta}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[1.45rem] font-bold tracking-tight text-[#0A1628] leading-[1.14] sm:text-[1.6rem]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[14px] leading-[1.55] text-[#475569] sm:line-clamp-none sm:text-[14.5px] sm:leading-[1.58]">
                      {pillar.detail}
                    </p>
                  </div>

                  {/* Crisp Line-Art Blueprint seamlessly blended over clean light card */}
                  <div className="mt-4 flex h-[200px] w-full items-end justify-center rounded-[14px] bg-[#F4F7FB] px-3 pt-2 sm:h-[230px]">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-full max-w-[96%] object-contain mix-blend-multiply opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:opacity-100"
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
