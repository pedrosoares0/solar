import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY } from '../data/starlux';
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
      className="relative flex w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#FCF7F2]"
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
        <div className="sky-grain absolute inset-0 opacity-[0.26] mix-blend-overlay" />
        <div className="sky-grain absolute inset-0 opacity-[0.10] mix-blend-multiply" />

        {/* Subtle GPU-composited diagonal morning sunlight & optical flare from top-left */}
        <div className="animate-sun-drift pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
          <svg
            viewBox="0 0 1440 960"
            preserveAspectRatio="xMinYMin slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              {/* Soft warm sun origin bloom */}
              <radialGradient id="hero-sun-core" cx="4%" cy="-2%" r="46%">
                <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.82" />
                <stop offset="28%" stopColor="#FFF3CE" stopOpacity="0.42" />
                <stop offset="62%" stopColor="#FFE7A8" stopOpacity="0.11" />
                <stop offset="100%" stopColor="#FFE7A8" stopOpacity="0" />
              </radialGradient>

              {/* Soft optical shaft falloff — smooth on all edges with zero filter blur cost */}
              <radialGradient id="hero-ray-soft" cx="24%" cy="50%" r="76%">
                <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#FFF6D8" stopOpacity="0.18" />
                <stop offset="80%" stopColor="#FFF6D8" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#FFF6D8" stopOpacity="0" />
              </radialGradient>

              {/* Soft optical bokeh flare */}
              <radialGradient id="hero-flare-dot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#FFF4D1" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FFF4D1" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Warm upper-left sun bloom */}
            <rect width="1440" height="960" fill="url(#hero-sun-core)" />

            {/* Soft-feathered diagonal sunlight beams descending toward the solar roof */}
            <ellipse
              cx="310"
              cy="220"
              rx="620"
              ry="135"
              transform="rotate(34 310 220)"
              fill="url(#hero-ray-soft)"
              opacity="0.72"
            />
            <ellipse
              cx="235"
              cy="170"
              rx="520"
              ry="62"
              transform="rotate(38 235 170)"
              fill="url(#hero-ray-soft)"
              opacity="0.6"
            />
            <ellipse
              cx="275"
              cy="135"
              rx="480"
              ry="48"
              transform="rotate(28 275 135)"
              fill="url(#hero-ray-soft)"
              opacity="0.5"
            />

            {/* Whisper-subtle optical lens flare circles along the diagonal axis */}
            <circle cx="290" cy="215" r="56" fill="url(#hero-flare-dot)" opacity="0.52" />
            <circle cx="430" cy="322" r="24" fill="url(#hero-flare-dot)" opacity="0.58" />
          </svg>
        </div>
      </motion.div>

      {/* Clean Minimalist Sky Stage — calibrated so the solar roofline & upper facade peek inside 100dvh */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex min-h-[65dvh] w-full max-w-[780px] flex-col items-center justify-center px-5 pt-28 pb-10 text-center sm:min-h-[68dvh] sm:pt-32 sm:pb-12 md:min-h-[70dvh]"
      >
        {/* 1. Compact Solaris-style Dual-Tone Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: SNAPPY_EASE }}
          className="inline-flex items-center gap-2 rounded-full bg-[#042A47] p-[3px] pr-3.5 text-[12px] font-medium text-white shadow-[0_8px_24px_-10px_rgba(4,42,71,0.38)]"
        >
          <span className="rounded-full bg-[#F5AE00] px-2.5 py-[2px] text-[11.5px] font-semibold tracking-tight text-[#042A47]">
            100% 5★ Google
          </span>
          <span className="text-white/90">Novo Hamburgo · RS · Equipe Própria</span>
        </motion.div>

        {/* 2. Pure Sculptural Host Grotesk Headline (2 tight lines) */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: SNAPPY_EASE }}
          className="mt-6 text-[2.5rem] font-medium leading-[1.06] tracking-[-0.035em] text-[#042A47] sm:text-[3.5rem] md:text-[4.25rem]"
        >
          Energia solar{' '}
          <span className="inline-block bg-gradient-to-r from-[#D48400] to-[#F5AE00] bg-clip-text pr-[0.06em] pb-[0.04em] font-serif text-[1.12em] font-normal italic tracking-[-0.015em] text-transparent">
            que move
          </span>
          <br />
          <span className="inline-block bg-gradient-to-r from-[#D48400] to-[#F5AE00] bg-clip-text pr-[0.06em] pb-[0.04em] font-serif text-[1.12em] font-normal italic tracking-[-0.015em] text-transparent">
            o futuro
          </span>{' '}
          da sua casa
        </motion.h1>

        {/* 3. Understated Inter Subtext (1 crisp sentence on mobile, full copy on desktop) */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: SNAPPY_EASE }}
          className="mt-4 max-w-[520px] text-[14.5px] leading-[1.6] text-[#17211C]/75 sm:text-[15.5px]"
        >
          Projetos fotovoltaicos residenciais, empresariais e manutenção em Novo
          Hamburgo e todo o RS.
          <span className="hidden sm:inline">
            {' '}
            Equipe própria sem terceirização e economia real na conta de luz.
          </span>
        </motion.p>

        {/* 4. Single Focused Primary CTA */}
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
          alt="Residência contemporânea equipada com painéis solares fotovoltaicos Starlux Energia Solar"
          className="block w-full min-w-[130%] -translate-x-[11.5%] select-none object-cover object-bottom sm:min-w-full sm:translate-x-0"
        />
      </motion.div>
    </section>
  );
}
