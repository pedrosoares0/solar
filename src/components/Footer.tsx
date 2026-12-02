import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  EnvelopeSimple,
  LinkedinLogo,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { COMPANY, NAV_LINKS } from '../data/geosolar';
import { SNAPPY_EASE } from './ui/Primitives';

export function Footer() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle architectural sky drift when scrolling into the closing sky banner
  const skyY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <footer className="relative bg-[#FCF7F2] text-[#0F1412]">
      {/* 1. Iconic Sky Banner with Mirrored Solar Panels + Centered Dark GeoSolar Logo */}
      <div
        ref={bannerRef}
        className="relative flex min-h-[280px] w-full items-center justify-center overflow-hidden sm:min-h-[360px] lg:min-h-[430px]"
      >
        {/* Sky Background */}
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

        {/* Bottom-Left Solar Panel (glides in smoothly on viewport entry) */}
        <motion.div
          initial={{ opacity: 0, x: -46, y: 28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: SNAPPY_EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-10 w-[34%] max-w-[440px] min-w-[140px] select-none"
        >
          <img
            src="/images/placa-footer.webp"
            alt=""
            className="block w-full object-contain object-bottom-left"
          />
        </motion.div>

        {/* Bottom-Right Mirrored Solar Panel (symmetrical inward reveal) */}
        <motion.div
          initial={{ opacity: 0, x: 46, y: 28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.08, ease: SNAPPY_EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-10 w-[34%] max-w-[440px] min-w-[140px] select-none"
        >
          <img
            src="/images/placa-footer.webp"
            alt=""
            className="block w-full -scale-x-100 object-contain object-bottom-left"
          />
        </motion.div>

        {/* Centered Monumental Dark GeoSolar Logo (masked silhouette matching the mockup) */}
        <motion.a
          href="#topo"
          aria-label="GeoSolar — Voltar ao topo"
          initial={{ opacity: 0, y: 22, scale: 0.95, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.14, ease: SNAPPY_EASE }}
          className="relative z-20 mx-auto block w-[58%] max-w-[540px] px-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02]"
        >
          <span className="relative block w-full">
            {/* Hidden img preserves exact intrinsic logo aspect ratio */}
            <img
              src="/images/logo-geo.png"
              alt="GeoSolar"
              className="w-full opacity-0 select-none"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#121715]"
              style={{
                maskImage: "url('/images/logo-geo.png')",
                WebkitMaskImage: "url('/images/logo-geo.png')",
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
      </div>

      {/* 2. Clean Architectural Footer Details Below the Sky Strip (without "DESDE 2008 · VISEU") */}
      <div className="border-t border-[#E5DDD2] bg-[#FCF7F2]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Company Description & Social Links (5 cols) */}
            <div className="md:col-span-5">
              <p className="max-w-md text-[15px] leading-relaxed text-[#2C3932]">
                {COMPANY.legalName} — Engenharia de energias renováveis,
                autoconsumo solar e climatização desenhada para durar.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD2] bg-white px-4 py-2 text-xs font-medium text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(15,20,18,0.06),0_4px_12px_-6px_rgba(15,20,18,0.14)] transition-transform hover:border-[#0F1412]/25 active:scale-[0.98]"
                >
                  <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
                  <span>Google Maps</span>
                  <ArrowUpRight weight="bold" className="h-3 w-3" />
                </a>
                <a
                  href={COMPANY.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD2] bg-white px-4 py-2 text-xs font-medium text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(15,20,18,0.06),0_4px_12px_-6px_rgba(15,20,18,0.14)] transition-transform hover:border-[#008FD5]/50 active:scale-[0.98]"
                >
                  <LinkedinLogo
                    weight="fill"
                    className="h-3.5 w-3.5 text-[#008FD5]"
                  />
                  <span>LinkedIn</span>
                  <ArrowUpRight weight="bold" className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Navigation Column (3 cols) */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B62]">
                Navegação
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#25312B]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#0F1412]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="transition-colors hover:text-[#0F1412]"
                  >
                    Perguntas Frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Headquarters & Direct Contact (4 cols) */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B62]">
                Sede &amp; Contactos
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#25312B]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    weight="fill"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5E12]"
                  />
                  <span>
                    {COMPANY.address}
                    <br />
                    {COMPANY.postal}
                  </span>
                </li>
                <li>
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center gap-2.5 font-medium transition-colors hover:text-[#0F1412]"
                  >
                    <Phone
                      weight="fill"
                      className="h-4 w-4 shrink-0 text-[#4A5E12]"
                    />
                    <span className="font-mono tabular-nums">
                      {COMPANY.phone}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.emailHref}
                    className="flex items-center gap-2.5 font-medium transition-colors hover:text-[#0F1412]"
                  >
                    <EnvelopeSimple
                      weight="fill"
                      className="h-4 w-4 shrink-0 text-[#FF7A00]"
                    />
                    <span>{COMPANY.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Bar */}
          <div className="mt-10 flex flex-col gap-2 border-t border-[#E5DDD2] pt-6 text-xs text-[#65766C] sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {COMPANY.legalName} Todos os direitos
              reservados.
            </span>
            <span className="font-mono tabular-nums">
              NIF {COMPANY.nif} · CAE 43222 · Viseu, Portugal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
