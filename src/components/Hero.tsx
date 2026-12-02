import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY } from '../data/geosolar';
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
          className="inline-flex items-center gap-2 rounded-full bg-[#111513] p-[3px] pr-3.5 text-[12px] font-medium text-white shadow-[0_8px_24px_-10px_rgba(15,20,18,0.32)]"
        >
          <span className="rounded-full bg-[#D9F056] px-2.5 py-[2px] text-[11.5px] font-semibold tracking-tight text-[#0F1412]">
            Desde 2008
          </span>
          <span className="text-white/90">Viseu · Energias Renováveis</span>
        </motion.div>

        {/* 2. Pure Sculptural Host Grotesk Headline (2 tight lines) */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: SNAPPY_EASE }}
          className="mt-6 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.035em] text-[#0F1412] sm:text-[3.5rem] md:text-[4.25rem]"
        >
          Energia solar que move
          <br />o futuro da sua casa
        </motion.h1>

        {/* 3. Understated Inter Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: SNAPPY_EASE }}
          className="mt-4 max-w-[460px] text-[14.5px] leading-[1.6] text-[#17211C]/75 sm:text-[15.5px]"
        >
          Soluções fotovoltaicas, baterias e climatização desenhadas à medida em
          Viseu. Reduza custos energéticos com autonomia real.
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
            variant="dark"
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
          alt="Moradia contemporânea equipada com painéis solares fotovoltaicos GeoSolar"
          className="block w-full min-w-[130%] -translate-x-[11.5%] select-none object-cover object-bottom sm:min-w-full sm:translate-x-0"
        />
      </motion.div>
    </section>
  );
}
