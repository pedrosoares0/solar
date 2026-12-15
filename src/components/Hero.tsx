import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY } from '../data/sunnyclouds';
import { PrimaryCta, SNAPPY_EASE } from './ui/Primitives';

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle architectural depth while scrolling past the fold
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const copyY = useTransform(scrollYProgress, [0, 0.75], ['0%', '14%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.1]);

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative flex w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#0A1628]"
    >
      {/* Extended Sky Backdrop (ceu2.webp) with fine photographic grainy texture */}
      <motion.div
        style={{ y: skyY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/ceu2.webp"
          alt=""
          className="h-full w-full object-cover object-top"
        />
        {/* Crisp analog film grain overlay over ceu2.webp */}
        <div className="sky-grain absolute inset-0 opacity-[0.24] mix-blend-overlay" />
        <div className="sky-grain absolute inset-0 opacity-[0.08] mix-blend-multiply" />

        {/* Subtle GPU-composited diagonal morning sunlight from top-left */}
        <div className="animate-sun-drift pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
          <svg
            viewBox="0 0 1440 960"
            preserveAspectRatio="xMinYMin slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hero-sun-core" cx="4%" cy="-2%" r="46%">
                <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.82" />
                <stop offset="28%" stopColor="#FFF3CE" stopOpacity="0.4" />
                <stop offset="62%" stopColor="#FFE7A8" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#FFE7A8" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="hero-ray-soft" cx="24%" cy="50%" r="76%">
                <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.42" />
                <stop offset="45%" stopColor="#FFF6D8" stopOpacity="0.16" />
                <stop offset="80%" stopColor="#FFF6D8" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#FFF6D8" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="hero-flare-dot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
                <stop offset="55%" stopColor="#FFF4D1" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#FFF4D1" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="960" fill="url(#hero-sun-core)" />

            <ellipse
              cx="310"
              cy="220"
              rx="620"
              ry="135"
              transform="rotate(34 310 220)"
              fill="url(#hero-ray-soft)"
              opacity="0.7"
            />
            <ellipse
              cx="235"
              cy="170"
              rx="520"
              ry="62"
              transform="rotate(38 235 170)"
              fill="url(#hero-ray-soft)"
              opacity="0.58"
            />
            <ellipse
              cx="275"
              cy="135"
              rx="480"
              ry="48"
              transform="rotate(28 275 135)"
              fill="url(#hero-ray-soft)"
              opacity="0.48"
            />

            <circle cx="290" cy="215" r="56" fill="url(#hero-flare-dot)" opacity="0.48" />
            <circle cx="430" cy="322" r="24" fill="url(#hero-flare-dot)" opacity="0.52" />
          </svg>
        </div>
      </motion.div>

      {/* Clean Minimalist Sky Stage — calibrated so the solar roofline & top facade peek inside 100dvh */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex min-h-[65dvh] w-full max-w-[820px] flex-col items-center justify-center px-5 pt-28 pb-10 text-center sm:min-h-[68dvh] sm:pt-32 sm:pb-12 md:min-h-[70dvh]"
      >
        {/* Clean Architectural Location Line (zero pill clutter) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: SNAPPY_EASE }}
          className="inline-flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A1628]/85 sm:text-[11.5px]"
        >
          <span className="h-[2px] w-6 bg-[#D9A100]" aria-hidden="true" />
          <span>Almada · Margem Sul &amp; Grande Lisboa</span>
          <span className="h-[2px] w-6 bg-[#D9A100]" aria-hidden="true" />
        </motion.div>

        {/* Bold Architectural Space Grotesk Headline — crisp matte dark navy + solid gold highlight */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: SNAPPY_EASE }}
          className="mt-5 text-[2.5rem] font-bold leading-[1.03] tracking-[-0.04em] text-[#0A1628] sm:text-[3.65rem] md:text-[4.45rem]"
        >
          Energia solar com{' '}
          <span className="text-[#C48F00]">rigor elétrico</span>
          <br />
          para a sua moradia
        </motion.h1>

        {/* Direct PT-PT Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: SNAPPY_EASE }}
          className="mt-4 max-w-[560px] text-[14.5px] leading-[1.6] text-[#0A1628]/80 sm:text-[15.5px]"
        >
          Autoconsumo fotovoltaico, sistemas híbridos com baterias e instalações
          elétricas certificadas DGEG em Almada e Grande Lisboa.
          <span className="hidden sm:inline">
            {' '}
            Poupança real na fatura com acompanhamento técnico direto.
          </span>
        </motion.p>

        {/* Single Focused Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.27, ease: SNAPPY_EASE }}
          className="mt-7"
        >
          <PrimaryCta
            label={COMPANY.ctaPrimary}
            href="#contacto"
            onClick={onOpenContact}
            variant="solar"
            size="lg"
          />
        </motion.div>
      </motion.div>

      {/* Full-Width Architectural Villa (casa.webp) — edge-to-edge 100% width anchored flush to bottom */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.18, ease: SNAPPY_EASE }}
        className="relative z-10 mt-auto w-full leading-none"
      >
        <img
          src="/images/casa.webp"
          alt="Moradia contemporânea equipada com energia solar fotovoltaica Sunnyclouds Energias Renováveis"
          className="block w-full min-w-[130%] -translate-x-[11.5%] select-none object-cover object-bottom sm:min-w-full sm:translate-x-0"
        />
      </motion.div>
    </section>
  );
}
