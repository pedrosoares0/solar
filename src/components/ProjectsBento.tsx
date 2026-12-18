import { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/energicoimbra';
import { Reveal } from './ui/Primitives';

const GROUND = '#010232';
const ENTER = 0.74;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - (1 - t) * (1 - t) * (1 - t);

function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOutCubic(clamp01((v * span - (j - 1)) / ENTER));
}

const ACCENT_BY_CATEGORY: Record<
  ProjectCase['category'],
  { bg: string; icon: string }
> = {
  'Solar Fotovoltaico': { bg: '#CCDADB', icon: '#010232' },
  'Climatização & AQS': { bg: '#CCDADB', icon: '#010232' },
  'Elétrica & Empresas': { bg: '#CCDADB', icon: '#010232' },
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
      if (rect.bottom < -stageH || rect.top > stageH * 1.5) return;

      const v = clamp01((stickyTop - rect.top) / scrollableH);
      if (Math.abs(v - lastV) < 0.0002) return;
      lastV = v;

      for (let i = 0; i < count; i++) {
        const cardEl = cardRefs.current[i];
        const dimEl = dimRefs.current[i];
        if (!cardEl) continue;

        const a = arrived(i, v, count);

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
      className="relative bg-[#010232] pt-12 pb-6 text-[#F4F8F8] sm:pt-24 sm:pb-8"
      aria-label="Soluções e projetos da EnergiCoimbra em Coimbra"
    >
      {/* Clean Editorial Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-3.5 sm:gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#F4F8F8] leading-[1.06] sm:text-[2.75rem] sm:leading-[1.04]">
              Soluções{' '}
              <span className="bg-gradient-to-r from-[#EFF6F6] via-[#CCDADB] to-[#8FA5A8] bg-clip-text text-transparent">
                chave-na-mão
              </span>{' '}
              para moradias e empresas em Coimbra.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="hidden max-w-md sm:block md:text-right">
            <p className="text-[14px] leading-relaxed text-[#9AA7BD] sm:text-[14.5px]">
              Deslize para explorar as frentes da EnergiCoimbra: fotovoltaico,
              coletores térmicos, bombas de calor, ar condicionado e elétrica.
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
                className="relative overflow-hidden rounded-[24px] border border-[#CCDADB]/20 shadow-[0_26px_60px_-24px_rgba(1,2,30,0.88)] sm:rounded-[26px]"
                style={{ background: GROUND }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block h-[64svh] max-h-[510px] min-h-[400px] w-full object-cover object-center sm:aspect-[16/9] sm:h-auto sm:max-h-none sm:min-h-0"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[54%] bg-[#010232]/72 sm:hidden"
                  style={{
                    maskImage:
                      'linear-gradient(to top, black 0%, rgba(0,0,0,0.78) 54%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to top, black 0%, rgba(0,0,0,0.78) 54%, transparent 100%)',
                  }}
                />

                {/* Bottom-Left Copy */}
                <div className="absolute right-4 bottom-[74px] left-4 z-10 p-0 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[54%] sm:rounded-[20px] sm:border sm:border-[#CCDADB]/25 sm:bg-[#010232]/94 sm:p-6 sm:shadow-[0_16px_36px_-18px_rgba(1,2,30,0.85)] lg:max-w-[46%]">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)] sm:text-[#B5C2D4] sm:drop-shadow-none">
                    <MapPin
                      weight="fill"
                      className="h-3.5 w-3.5 text-[#CCDADB]"
                    />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="mt-1 font-display text-[21px] font-bold tracking-tight text-white leading-[1.14] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:mt-2 sm:text-[23px] sm:text-[#F4F8F8] sm:drop-shadow-none lg:text-[26px]">
                    {project.title}
                  </h3>

                  <p className="mt-2 hidden text-[14.5px] leading-relaxed text-[#A7B5C9] sm:block">
                    {project.summary}
                  </p>

                  <div className="mt-4 hidden items-center gap-2 border-t border-white/[0.1] pt-3.5 font-mono text-[11.5px] sm:flex">
                    <span className="font-medium text-[#F4F8F8]">
                      {project.capacity}
                    </span>
                    <span className="text-[#CCDADB]">·</span>
                    <span className="font-semibold text-[#CCDADB]">
                      {project.saving}
                    </span>
                  </div>
                </div>

                <ProjectCutoutAction
                  project={project}
                  ground={GROUND}
                  onSelectProject={onSelectProject}
                />

                <div
                  ref={(el) => {
                    dimRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-[#010220] will-change-[opacity]"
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
        className="group/btn flex items-center gap-2.5 rounded-tl-[16px] py-2 pr-1 pl-3.5 text-[#F4F8F8] outline-none sm:gap-5 sm:rounded-tl-[20px] sm:py-3.5 sm:pl-6"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[13px] font-bold tracking-[-0.015em] text-[#F4F8F8] sm:text-[18px]">
            {project.category}
          </span>
          <span className="text-[10.5px] text-[#A7B5C9] underline-offset-4 group-hover/btn:text-[#CCDADB] group-hover/btn:underline group-focus-visible/btn:underline sm:text-[13.5px]">
            Pedir estudo semelhante
          </span>
        </span>

        <span
          className="grid size-9 place-items-center rounded-full shadow-[0_6px_18px_-4px_rgba(204,218,219,0.35)] transition-transform duration-200 ease-out group-hover/btn:rotate-45 group-active/btn:scale-90 group-focus-visible/btn:outline-2 group-focus-visible/btn:outline-offset-2 sm:size-[50px]"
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
