import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { COMPANY } from '../data/bestsol';
import { SNAPPY_EASE } from './ui/Primitives';

export function Footer() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const skyY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <footer className="relative bg-[#FCF7F2] text-[#111311]">
      {/* 1. Iconic Sky Banner with Mirrored Solar Panels + Monumental BestSol Logo */}
      <div
        ref={bannerRef}
        className="relative flex min-h-[245px] w-full items-center justify-center overflow-hidden sm:min-h-[310px] lg:min-h-[350px]"
      >
        <motion.div
          style={{ y: skyY }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-8 inset-x-0 z-0 will-change-transform"
        >
          <img
            src="/images/footer-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="sky-grain absolute inset-0 opacity-[0.22] mix-blend-overlay" />
        </motion.div>

        {/* Bottom-Left Solar Panel */}
        <motion.div
          initial={{ opacity: 0, x: -46, y: 28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: SNAPPY_EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-10 w-[27%] min-w-[96px] max-w-[430px] select-none sm:w-[33%] sm:min-w-[130px]"
        >
          <img
            src="/images/placa-footer.webp"
            alt=""
            className="block w-full object-contain object-bottom-left"
          />
        </motion.div>

        {/* Bottom-Right Mirrored Solar Panel */}
        <motion.div
          initial={{ opacity: 0, x: 46, y: 28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.08, ease: SNAPPY_EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-10 w-[27%] min-w-[96px] max-w-[430px] select-none sm:w-[33%] sm:min-w-[130px]"
        >
          <img
            src="/images/placa-footer.webp"
            alt=""
            className="block w-full -scale-x-100 object-contain object-bottom-left"
          />
        </motion.div>

        {/* Centered Brand Stack: Monumental BestSol Horizontal Logo + Legal Info + Dev Credit */}
        <div className="relative z-20 mx-auto flex w-full max-w-[920px] flex-col items-center px-5 pt-7 pb-12 text-center sm:px-6 sm:py-10">
          <motion.a
            href="#topo"
            aria-label="BestSol Energias Renováveis — Voltar ao topo"
            initial={{ opacity: 0, y: 22, scale: 0.95, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.14, ease: SNAPPY_EASE }}
            className="block w-[74%] max-w-[270px] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.015] sm:w-[80%] sm:max-w-[600px]"
          >
            <span className="relative block w-full">
              <img
                src="/images/logo-bestsol.webp"
                alt="BestSol — Energias Renováveis"
                className="w-full opacity-0 select-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#111311]"
                style={{
                  maskImage: "url('/images/logo-bestsol.webp')",
                  WebkitMaskImage: "url('/images/logo-bestsol.webp')",
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                }}
              />
            </span>
          </motion.a>

          {/* Compact Legal & Coverage Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.26, ease: SNAPPY_EASE }}
            className="mt-3 space-y-0.5 text-[10.5px] leading-relaxed font-medium text-[#111311]/82 sm:mt-4 sm:text-xs"
          >
            <p>
              © {new Date().getFullYear()} {COMPANY.legalName}
            </p>
            <p className="font-mono text-[10px] text-[#111311]/75 sm:text-[11px]">
              Instalação em Todo o País · Portugal
            </p>
          </motion.div>

          {/* Developer Attribution with Masked Pedro Soares Logo */}
          <motion.a
            href="https://github.com/pedrosoares0"
            target="_blank"
            rel="noreferrer"
            aria-label="Desenvolvido por Pedro Soares (GitHub)"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.34, ease: SNAPPY_EASE }}
            className="group mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-medium text-[#111311]/80 transition-opacity duration-200 hover:text-[#111311] sm:mt-2.5 sm:gap-2 sm:text-[11px]"
          >
            <span>Desenvolvido por</span>
            <span className="relative inline-block h-[15px] w-auto sm:h-[18px]">
              <img
                src="/images/logo-pedro.webp"
                alt="Pedro Soares"
                className="h-[15px] w-auto opacity-0 select-none sm:h-[18px]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#111311] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  maskImage: "url('/images/logo-pedro.webp')",
                  WebkitMaskImage: "url('/images/logo-pedro.webp')",
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'left center',
                  WebkitMaskPosition: 'left center',
                }}
              />
            </span>
          </motion.a>
        </div>
      </div>

      {/* 2. Ultra-Clean Essential Contact Strip Below the Sky Banner */}
      <div className="border-t border-[#E5DDD2] bg-[#FCF7F2]">
        <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-6 sm:px-10 sm:py-5 lg:px-12">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[#25312B] sm:gap-x-6 sm:text-[13.5px]">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 font-mono font-medium tabular-nums transition-colors hover:text-[#111311]"
              >
                <Phone
                  weight="fill"
                  className="h-3.5 w-3.5 shrink-0 text-[#C49B00]"
                />
                <span>{COMPANY.phone}</span>
              </a>

              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#111311]"
              >
                <InstagramLogo
                  weight="fill"
                  className="h-3.5 w-3.5 shrink-0 text-[#111311]"
                />
                <span>{COMPANY.instagramHandle}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pr-12 sm:pr-0">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E5DDD2] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#111311] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(15,20,18,0.06)] transition-transform hover:border-[#C49B00]/55 active:scale-[0.98] sm:px-3.5 sm:text-xs"
              >
                <MapPin weight="fill" className="h-3.5 w-3.5 text-[#C49B00]" />
                <span>Google Maps</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E5DDD2] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#111311] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(15,20,18,0.06)] transition-transform hover:border-[#F2CE00]/75 active:scale-[0.98] sm:px-3.5 sm:text-xs"
              >
                <WhatsappLogo
                  weight="fill"
                  className="h-3.5 w-3.5 text-[#C49B00]"
                />
                <span>WhatsApp</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
              <a
                href={COMPANY.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E5DDD2] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#111311] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(15,20,18,0.06)] transition-transform hover:border-[#111311]/35 active:scale-[0.98] sm:px-3.5 sm:text-xs"
              >
                <FacebookLogo weight="fill" className="h-3.5 w-3.5 text-[#111311]" />
                <span>Facebook</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
