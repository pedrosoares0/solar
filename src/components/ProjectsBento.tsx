import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/geosolar';
import { Reveal } from './ui/Primitives';

const GROUND = '#FCF7F2';
const ENTER = 0.72;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** How far card `j` has arrived (0 below the viewport, 1 landed in place) at deck progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOutCubic(clamp01((v * span - (j - 1)) / ENTER));
}

const ACCENT_BY_CATEGORY: Record<
  ProjectCase['category'],
  { bg: string; icon: string }
> = {
  Empresarial: { bg: '#0F1412', icon: '#D9F056' },
  Residencial: { bg: '#2B4212', icon: '#D9F056' },
  Climatização: { bg: '#0C5278', icon: '#FCF7F2' },
};

interface ProjectsBentoProps {
  onSelectProject?: (label: string) => void;
}

export function ProjectsBento({ onSelectProject }: ProjectsBentoProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = PROJECTS.length;

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  // Critically damped spring: follows Lenis & wheel input smoothly without overshoot
  const progress = useSpring(scrollYProgress, {
    stiffness: 360,
    damping: 46,
    mass: 0.35,
  });

  return (
    <section
      id="projetos"
      className="relative bg-[#FCF7F2] pt-16 sm:pt-24 pb-8"
      aria-label="Projetos desenhados para o clima real de Viseu"
    >
      {/* Clean Editorial Header */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD2] bg-[#F4ECE2] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4C5B53]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4A5E12]" />
              Portfólio · Distrito de Viseu
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.75rem] leading-[1.06]">
              Projetos desenhados para o clima real de Viseu.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-md md:text-right">
            <p className="text-[14.5px] leading-relaxed text-[#4C5B53]">
              Desça a página para explorar instalações reais em contexto
              empresarial, residencial e de climatização integrada.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Scroll-Dealt 3D Project Deck */}
      <div
        ref={deckRef}
        className="relative mt-6 w-full sm:mt-8"
        style={{ height: `${Math.max(1, count) * 100}svh` }}
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 [perspective:1800px] sm:px-10 lg:px-14">
          {PROJECTS.map((project, index) => (
            <DeckCard
              key={project.id}
              project={project}
              index={index}
              count={count}
              progress={progress}
              still={reduce}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface DeckCardProps {
  project: ProjectCase;
  index: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  onSelectProject?: (label: string) => void;
}

function DeckCard({
  project,
  index,
  count,
  progress,
  still,
  onSelectProject,
}: DeckCardProps) {
  // Smooth count of cards currently stacked on top of this card
  const above = (v: number) => {
    let n = 0;
    for (let j = index + 1; j < count; j++) {
      n += arrived(j, v, count);
    }
    return Math.min(3, n);
  };

  // GPU-compositor-only transforms (zero per-frame CSS blur filter for locked 60/120fps)
  const y = useTransform(
    progress,
    (v) => `${(1 - arrived(index, v, count)) * 106 - above(v) * 4.4}svh`
  );
  const rotateX = useTransform(
    progress,
    (v) => -(1 - arrived(index, v, count)) * 26 + above(v) * 4.5
  );
  const scale = useTransform(
    progress,
    (v) => 0.91 + 0.09 * arrived(index, v, count) - above(v) * 0.045
  );
  const dim = useTransform(progress, (v) => above(v) * 0.22);

  // Reduced-motion fallback: static snap without 3D motion
  const stillY = useTransform(progress, (v) =>
    arrived(index, v, count) >= 0.5 ? '0svh' : '110svh'
  );

  return (
    <motion.article
      aria-label={`${project.category}: ${project.title}`}
      className="col-start-1 row-start-1 mt-[5.5svh] w-[min(100%,calc(78svh*16/9),1380px)] origin-[50%_25%] will-change-transform max-sm:mt-[4svh] max-sm:w-full"
      style={{
        zIndex: index + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale }),
      }}
    >
      <div
        className="group relative overflow-hidden rounded-[26px] shadow-[0_44px_88px_-34px_rgba(15,20,18,0.36)]"
        style={{ background: GROUND }}
      >
        {/* Full-bleed architectural project photography */}
        <img
          src={project.image}
          alt={project.title}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className="block aspect-[16/9] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025] max-sm:aspect-[4/5]"
        />

        {/* Top Floating Architectural Metadata */}
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/80 bg-[#FCF7F2]/92 px-3.5 py-1.5 text-[12px] font-semibold tracking-tight text-[#0F1412] backdrop-blur-md">
              {project.category}
            </span>
            <span className="rounded-full bg-[#D9F056] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums">
              {project.year}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/80 bg-[#FCF7F2]/92 px-3 py-1.5 text-[12px] font-medium text-[#3E4C44] backdrop-blur-md sm:inline-flex">
              <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
              {project.location}
            </span>
          </div>

          <span className="rounded-full border border-white/80 bg-[#FCF7F2]/92 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums backdrop-blur-md">
            0{index + 1} / 0{count}
          </span>
        </div>

        {/* Bottom-Left Editorial Copy Card (existing GeoSolar project texts) */}
        <div className="absolute right-3.5 bottom-[88px] left-3.5 z-10 rounded-[20px] border border-white/85 bg-[#FCF7F2]/93 p-4 shadow-[0_20px_44px_-24px_rgba(15,20,18,0.28)] backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[54%] sm:p-6 lg:max-w-[46%]">
          <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#526259] sm:hidden">
            <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
            <span>{project.location}</span>
          </div>

          <h3 className="mt-1 font-display text-[18px] font-medium tracking-tight text-[#0F1412] leading-[1.15] sm:mt-0 sm:text-[23px] lg:text-[26px]">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#3E4C44] sm:line-clamp-none sm:text-[14.5px]">
            {project.summary}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4">
            <span className="rounded-full border border-[#E5DDD2] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#0F1412] sm:text-[11.5px]">
              {project.capacity}
            </span>
            <span className="rounded-full bg-[#D9F056] px-3 py-1 font-mono text-[11px] font-semibold text-[#162004] sm:text-[11.5px]">
              {project.saving}
            </span>
          </div>
        </div>

        {/* Bottom-Right Curved Cutout Action Notch */}
        <ProjectCutoutAction
          project={project}
          ground={GROUND}
          onSelectProject={onSelectProject}
        />

        {/* Soft Dimming Veil for Covered Cards Beneath */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[#0F1412]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

/** Signature curved cutout button nestled into the bottom-right corner of each card. */
function ProjectCutoutAction({
  project,
  ground,
  onSelectProject,
}: {
  project: ProjectCase;
  ground: string;
  onSelectProject?: (label: string) => void;
}) {
  const R = 18;
  const accent = ACCENT_BY_CATEGORY[project.category];

  const corner = (
    <svg
      aria-hidden="true"
      width={R}
      height={R}
      viewBox={`0 0 ${R} ${R}`}
      className="block"
    >
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );

  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="pointer-events-none absolute right-0 bottom-full">
        {corner}
      </div>
      <div className="pointer-events-none absolute right-full bottom-0">
        {corner}
      </div>

      <a
        href="#contacto"
        onClick={() =>
          onSelectProject?.(`${project.category} · ${project.title}`)
        }
        aria-label={`Pedir estudo semelhante a ${project.title}`}
        className="group/btn flex items-center gap-3.5 rounded-tl-[20px] py-2.5 pr-1 pl-4 text-[#0F1412] outline-none sm:gap-5 sm:py-3.5 sm:pl-6"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[#0F1412] sm:text-[18px]">
            {project.category}
          </span>
          <span className="text-[12px] text-[#4C5B53] underline-offset-4 group-hover/btn:underline group-focus-visible/btn:underline sm:text-[13.5px]">
            Pedir estudo semelhante
          </span>
        </span>

        <span
          className="grid size-11 place-items-center rounded-full transition-transform duration-200 ease-out group-hover/btn:rotate-45 group-active/btn:scale-90 group-focus-visible/btn:outline-2 group-focus-visible/btn:outline-offset-2 sm:size-[50px]"
          style={{
            background: accent.bg,
            color: accent.icon,
            outlineColor: accent.bg,
          }}
        >
          <ArrowUpRight weight="bold" className="size-5 sm:size-5" />
        </span>
      </a>
    </div>
  );
}
