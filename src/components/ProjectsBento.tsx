import { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/upperenergy';
import { Reveal } from './ui/Primitives';

const GROUND = '#0B0C0B';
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
  'Estrutura Solo': { bg: '#E5B83B', icon: '#0B0C0B' },
  'Geradores & Autonomia': { bg: '#E5B83B', icon: '#0B0C0B' },
  'Empresarial & BIPV': { bg: '#E5B83B', icon: '#0B0C0B' },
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
    let stickyTop = 0;
    let scrollableH = Math.max(1, deck.offsetHeight - stageH);

    const measure = () => {
      stageH = stage.clientHeight || window.innerHeight;
      stickyTop = parseFloat(window.getComputedStyle(stage).top) || 0;
      scrollableH = Math.max(1, deck.offsetHeight - stageH);
      lastV = -1;
    };

    const update = () => {
      rafId = 0;
      const rect = deck.getBoundingClientRect();
      // Skip DOM writes completely when section is far offscreen
      if (rect.bottom < -stageH || rect.top > stageH * 1.5) return;

      const v = clamp01((stickyTop - rect.top) / scrollableH);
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
          const d = above * 0.28;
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
      className="relative bg-[#0B0C0B] pt-12 pb-6 text-[#F5F2EB] sm:pt-24 sm:pb-8"
      aria-label="Projetos e obras da W Upper Energy em Camaquã e Rio Grande do Sul"
    >
      {/* Clean Editorial Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-3.5 sm:gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B83B]/25 bg-[#161715] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FCE08B] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5B83B]" />
              Portfólio · Camaquã &amp; Costa Doce · RS
            </span>
            <h2 className="mt-3 text-[1.75rem] font-bold tracking-tight text-[#F5F2EB] leading-[1.06] sm:mt-4 sm:text-[2.75rem] sm:leading-[1.04]">
              Obras de{' '}
              <span className="bg-gradient-to-r from-[#FCE08B] via-[#E5B83B] to-[#C69214] bg-clip-text text-transparent">
                alta potência
              </span>{' '}
              em solo, telhado e indústria.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="hidden max-w-md sm:block md:text-right">
            <p className="text-[14px] leading-relaxed text-[#9FA49C] sm:text-[14.5px]">
              Role para explorar nossas frentes de engenharia: estruturas de
              solo, geradores, sistemas híbridos, BIPV e montagem industrial.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Lightweight GPU-Composited Scroll-Dealt 3D Project Deck */}
      <div
        ref={deckRef}
        className="relative mt-0 h-[210svh] w-full sm:mt-8 sm:h-[255svh]"
      >
        <div
          ref={stageRef}
          className="sticky top-[74px] grid h-[calc(100svh-74px)] place-items-center overflow-hidden px-4 pb-6 sm:top-0 sm:h-[100svh] sm:px-10 sm:pb-0 lg:px-14"
        >
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              aria-label={`${project.category}: ${project.title}`}
              className="col-start-1 row-start-1 mt-0 w-full origin-[50%_25%] will-change-transform [backface-visibility:hidden] [contain:layout_paint_style] sm:mt-[5.5svh] sm:w-[min(100%,calc(78svh*16/9),1360px)]"
              style={{
                zIndex: index + 1,
                visibility: index === 0 ? 'visible' : 'hidden',
              }}
            >
              <div
                className="relative overflow-hidden rounded-[24px] border border-[#E5B83B]/20 shadow-[0_26px_60px_-24px_rgba(0,0,0,0.85)] sm:rounded-[26px]"
                style={{ background: GROUND }}
              >
                {/* Full-bleed architectural project photography */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block h-[64svh] max-h-[510px] min-h-[400px] w-full object-cover object-center sm:aspect-[16/9] sm:h-auto sm:max-h-none sm:min-h-0"
                />

                {/* Mobile-only subtle legibility vignette so pure white text pops without any box */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[54%] bg-[#070807]/68 sm:hidden"
                  style={{
                    maskImage:
                      'linear-gradient(to top, black 0%, rgba(0,0,0,0.78) 54%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to top, black 0%, rgba(0,0,0,0.78) 54%, transparent 100%)',
                  }}
                />

                {/* Top Floating Architectural Metadata */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-2 sm:top-6 sm:left-6">
                  <span className="rounded-full border border-[#E5B83B]/30 bg-[#0B0C0B]/92 px-3 py-1 text-[11.5px] font-semibold tracking-tight text-[#F5F2EB] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.75)] sm:px-3.5 sm:py-1.5 sm:text-[12px]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#FCE08B]/70 bg-gradient-to-br from-[#FCE08B] via-[#E5B83B] to-[#C69214] px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#0B0C0B] tabular-nums shadow-[0_8px_18px_-6px_rgba(229,184,59,0.5)] sm:py-1.5 sm:text-[11px]">
                    {project.badge}
                  </span>
                  <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0C0B]/90 px-3 py-1.5 text-[12px] font-medium text-[#D8DCD5] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.75)] sm:inline-flex">
                    <MapPin
                      weight="fill"
                      className="h-3.5 w-3.5 text-[#E5B83B]"
                    />
                    {project.location}
                  </span>
                </div>

                {/* Bottom-Left Copy: pure white text over photo on mobile, dark obsidian card on desktop */}
                <div className="absolute right-4 bottom-[74px] left-4 z-10 p-0 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[54%] sm:rounded-[20px] sm:border sm:border-[#E5B83B]/25 sm:bg-[#121311]/94 sm:p-6 sm:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.8)] lg:max-w-[46%]">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)] sm:hidden">
                    <MapPin
                      weight="fill"
                      className="h-3.5 w-3.5 text-[#E5B83B]"
                    />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="mt-1 font-display text-[21px] font-bold tracking-tight text-white leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:mt-0 sm:text-[23px] sm:text-[#F5F2EB] sm:drop-shadow-none lg:text-[26px]">
                    {project.title}
                  </h3>

                  <p className="mt-2 hidden text-[14.5px] leading-relaxed text-[#A3A8A0] sm:block">
                    {project.summary}
                  </p>

                  <div className="mt-4 hidden flex-wrap items-center gap-2 sm:flex">
                    <span className="rounded-full border border-white/12 bg-[#1B1D19] px-3 py-1 font-mono text-[11.5px] font-medium text-[#F5F2EB]">
                      {project.capacity}
                    </span>
                    <span className="rounded-full bg-gradient-to-br from-[#FCE08B] to-[#C69214] px-3 py-1 font-mono text-[11.5px] font-bold text-[#0B0C0B]">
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
                  className="pointer-events-none absolute inset-0 z-20 bg-[#050605] will-change-[opacity]"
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
        aria-label={`Solicitar orçamento semelhante a ${project.title}`}
        className="group/btn flex items-center gap-2.5 rounded-tl-[16px] py-2 pr-1 pl-3.5 text-[#F5F2EB] outline-none sm:gap-5 sm:rounded-tl-[20px] sm:py-3.5 sm:pl-6"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[13px] font-bold tracking-[-0.015em] text-[#F5F2EB] sm:text-[18px]">
            {project.category}
          </span>
          <span className="text-[10.5px] text-[#B3B8B0] underline-offset-4 group-hover/btn:text-[#FCE08B] group-hover/btn:underline group-focus-visible/btn:underline sm:text-[13.5px]">
            Solicitar orçamento parecido
          </span>
        </span>

        <span
          className="grid size-9 place-items-center rounded-full shadow-[0_6px_18px_-4px_rgba(229,184,59,0.5)] transition-transform duration-200 ease-out group-hover/btn:rotate-45 group-active/btn:scale-90 group-focus-visible/btn:outline-2 group-focus-visible/btn:outline-offset-2 sm:size-[50px]"
          style={{
            background: accent.bg,
            color: accent.icon,
            outlineColor: accent.bg,
          }}
        >
          <ArrowUpRight weight="bold" className="size-4 sm:size-5" />
        </span>
      </a>
    </div>
  );
}
