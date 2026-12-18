import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY } from '../data/energicoimbra';
import { PrimaryCta, SNAPPY_EASE } from './ui/Primitives';
import ParticleRays from './ui/ParticleRays';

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
      className="relative flex w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#010232]"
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

        {/* Subtle sky-blue depth at top-left so translucent white rays & sparkles read cleanly */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_58%_at_12%_0%,rgba(46,120,188,0.28)_0%,rgba(84,154,212,0.1)_48%,transparent_78%)]" />

        {/* Translucent White Sunbeam ParticleRays streaming softly from top-left */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-88">
          <ParticleRays
            color="#ffffff"
            particleColor="#ffffff"
            intensity={1.18}
            angle={34}
            spread={1.6}
            particleCount={5500}
            sparkle={1}
            rippleStrength={1}
            intro={true}
            length={1.55}
            originX={0.18}
            rayCount={5}
            particleSize={1.55}
            speed={0.45}
            lightMode={true}
          />
        </div>
      </motion.div>

      {/* Clean Minimalist Sky Stage */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex min-h-[65dvh] w-full max-w-[780px] flex-col items-center justify-center px-5 pt-28 pb-10 text-center sm:min-h-[68dvh] sm:pt-32 sm:pb-12 md:min-h-[70dvh]"
      >
        {/* 1. Compact Dual-Tone Midnight + Glacial Mist Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: SNAPPY_EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-[#CCDADB]/45 bg-[#010232] p-[3px] pr-3.5 text-[12px] font-medium text-[#F4F8F8] shadow-[0_12px_28px_-10px_rgba(1,2,50,0.42)]"
        >
          <span className="rounded-full bg-[#CCDADB] px-2.5 py-[2px] font-mono text-[11px] font-bold uppercase tracking-tight text-[#010232]">
            Coimbra
          </span>
          <span className="font-display text-[#F4F8F8]/95">
            Solar · Instalações Elétricas · Climatização
          </span>
        </motion.div>

        {/* 2. Bold Kinetic Space Grotesk Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: SNAPPY_EASE }}
          className="mt-6 text-[2.55rem] font-bold leading-[1.03] tracking-[-0.04em] text-[#010232] sm:text-[3.65rem] md:text-[4.45rem]"
        >
          Energia solar{' '}
          <span className="animate-gold-shimmer inline-block bg-gradient-to-r from-[#010232] via-[#2B4378] to-[#010232] bg-clip-text pb-[0.04em] text-transparent">
            e climatização
          </span>
          <br />
          com rigor em Coimbra
        </motion.h1>

        {/* 3. Bold Direct Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: SNAPPY_EASE }}
          className="mt-4 max-w-[540px] text-[14.5px] leading-[1.6] text-[#010232]/78 sm:text-[15.5px]"
        >
          Autoconsumo fotovoltaico, coletores solares, bombas de calor, ar
          condicionado e instalações elétricas em Coimbra.
          <span className="hidden sm:inline">
            {' '}
            Equipa certificada em gases fluorados e elegível para apoios de
            eficiência energética.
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

      {/* Full-Width Architectural Villa (casa.webp) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.18, ease: SNAPPY_EASE }}
        className="relative z-10 mt-auto w-full leading-none"
      >
        <img
          src="/images/casa.webp"
          alt="Moradia equipada com energia solar fotovoltaica e climatização EnergiCoimbra"
          className="block w-full min-w-[130%] -translate-x-[11.5%] select-none object-cover object-bottom sm:min-w-full sm:translate-x-0"
        />
      </motion.div>
    </section>
  );
}
