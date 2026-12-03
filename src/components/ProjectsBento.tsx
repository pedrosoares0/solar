import { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/geosolar';
import { Reveal } from './ui/Primitives';

const GROUND = '#FCF7F2';
const ENTER = 0.74;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - (1 - t) * (1 - t) * (1 - t);

/** How far card `j` has arrived (0 below viewport, 1 settled) at normalized progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOutCubic(clamp01((v * span - (j - 1)) / ENTER));
}

const ACCENT_BY_CATEGORY: Record<
  ProjectCase['category'],
  { bg: string; icon: string }
> = {
  Empresarial: { bg: '#D9F056', icon: '#0F1412' },
  Residencial: { bg: '#D9F056', icon: '#0F1412' },
  Climatização: { bg: '#D9F056', icon: '#0F1412' },
};

interface ProjectsBentoProps {
  onSelectProject?: (label: string) => void;
}

export function ProjectsBento({ onSelectProject }: ProjectsBentoProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const dimRefs = useRef<Array<HTMLDivElement | null>>([]);

  const count = PROJECTS.length;

  useEffect(() => {
    const deck = deckRef.current;
    const stage = stageRef.current;
    if (!deck || !stage) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastV = -1;
    let stageH = stage.clientHeight || window.innerHeight;
    let scrollableH = Math.max(1, deck.offsetHeight - stageH);

    const measure = () => {
      stageH = stage.clientHeight || window.innerHeight;
      scrollableH = Math.max(1, deck.offsetHeight - stageH);
      lastV = -1;
    };

    const update = () => {
      rafId = 0;
      const rect = deck.getBoundingClientRect();
      // Skip DOM writes completely when section is far offscreen
      if (rect.bottom < -stageH || rect.top > stageH * 1.5) return;

      const v = clamp01(-rect.top / scrollableH);
      if (Math.abs(v - lastV) < 0.0002) return;
      lastV = v;

      for (let i = 0; i < count; i++) {
        const cardEl = cardRefs.current[i];
        const dimEl = dimRefs.current[i];
        if (!cardEl) continue;

        const a = arrived(i, v, count);

        // Cull offscreen cards below the viewport so the GPU doesn't composite them
        if (a <= 0.001) {
          cardEl.style.visibility = 'hidden';
          cardEl.style.transform = `translate3d(0, ${stageH}px, 0)`;
          if (dimEl) dimEl.style.opacity = '0';
          continue;
        }

        cardEl.style.visibility = 'visible';

        if (reduceMotion) {
          const yPx = a >= 0.5 ? 0 : stageH * 1.1;
          cardEl.style.transform = `translate3d(0, ${yPx}px, 0)`;
          if (dimEl) dimEl.style.opacity = '0';
          continue;
        }

        let above = 0;
        for (let j = i + 1; j < count; j++) {
          above += arrived(j, v, count);
        }
        if (above > 3) above = 3;

        const yPx = (1 - a) * stageH * 1.02 - above * stageH * 0.042;
        const rx = -(1 - a) * 22 + above * 4;
        const sc = 0.92 + 0.08 * a - above * 0.042;

        // Single GPU-composited transform matrix per card (no blur, no backdrop-filter)
        cardEl.style.transform = `perspective(1800px) translate3d(0, ${yPx.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale3d(${sc.toFixed(4)}, ${sc.toFixed(4)}, 1)`;

        if (dimEl) {
          const d = above * 0.22;
          dimEl.style.opacity = d > 0.004 ? d.toFixed(3) : '0';
        }
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, [count]);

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

      {/* Lightweight GPU-Composited Scroll-Dealt 3D Project Deck */}
      <div
        ref={deckRef}
        className="relative mt-6 w-full sm:mt-8"
        style={{ height: `${Math.max(1, count) * 85}svh` }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 sm:px-10 lg:px-14"
        >
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              aria-label={`${project.category}: ${project.title}`}
              className="col-start-1 row-start-1 mt-[5.5svh] w-[min(100%,calc(78svh*16/9),1360px)] origin-[50%_25%] will-change-transform [backface-visibility:hidden] [contain:layout_paint_style] max-sm:mt-[4svh] max-sm:w-full"
              style={{
                zIndex: index + 1,
                visibility: index === 0 ? 'visible' : 'hidden',
              }}
            >
              <div
                className="relative overflow-hidden rounded-[26px] shadow-[0_20px_42px_-24px_rgba(15,20,18,0.28)]"
                style={{ background: GROUND }}
              >
                {/* Full-bleed architectural project photography (cached as one flat GPU texture) */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block aspect-[16/9] w-full object-cover object-center max-sm:aspect-[4/5]"
                />

                {/* Top Floating Architectural Metadata (tactile soft-3D pills, zero backdrop-filter cost) */}
                <div className="pointer-events-none absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 sm:top-6 sm:left-6">
                  <span className="rounded-full border border-white/95 bg-[#FCF7F2] px-3.5 py-1.5 text-[12px] font-semibold tracking-tight text-[#0F1412] shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_0_rgba(15,20,18,0.12),0_8px_16px_-6px_rgba(15,20,18,0.28),0_2px_4px_rgba(15,20,18,0.12)]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#EBF990]/80 bg-[#D9F056] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),inset_0_-2px_0_rgba(15,20,18,0.18),0_8px_16px_-6px_rgba(15,20,18,0.26),0_2px_4px_rgba(15,20,18,0.12)]">
                    {project.year}
                  </span>
                  <span className="hidden items-center gap-1.5 rounded-full border border-white/95 bg-[#FCF7F2] px-3 py-1.5 text-[12px] font-medium text-[#3E4C44] shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-2px_0_rgba(15,20,18,0.12),0_8px_16px_-6px_rgba(15,20,18,0.28),0_2px_4px_rgba(15,20,18,0.12)] sm:inline-flex">
                    <MapPin
                      weight="fill"
                      className="h-3.5 w-3.5 text-[#4A5E12]"
                    />
                    {project.location}
                  </span>
                </div>

                {/* Bottom-Left Editorial Copy Card (crisp ivory, zero backdrop-blur repaints) */}
                <div className="absolute right-3.5 bottom-[88px] left-3.5 z-10 rounded-[20px] border border-[#E8E0D6] bg-[#FCF7F2]/96 p-4 shadow-[0_12px_28px_-18px_rgba(15,20,18,0.22)] sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[54%] sm:p-6 lg:max-w-[46%]">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#526259] sm:hidden">
                    <MapPin
                      weight="fill"
                      className="h-3.5 w-3.5 text-[#4A5E12]"
                    />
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
                <div
                  ref={(el) => {
                    dimRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-[#0F1412] will-change-[opacity]"
                  style={{ opacity: 0 }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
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
