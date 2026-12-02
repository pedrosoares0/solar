import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/geosolar';
import { Reveal, SNAPPY_EASE } from './ui/Primitives';
import { cn } from '../lib/cn';

const CATEGORIES = ['Todos', 'Residencial', 'Empresarial', 'Climatização'] as const;

export function ProjectsBento() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('Todos');

  const visibleProjects: ProjectCase[] =
    filter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projetos"
      className="flex min-h-[90dvh] flex-col justify-center bg-[#FCF7F2] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.65rem] leading-[1.06]">
              Projetos desenhados para o clima real de Viseu.
            </h2>
          </Reveal>

          {/* Soft-3D Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-medium transition-[background-color,border-color,transform,box-shadow] duration-200 active:scale-[0.97]',
                    active
                      ? 'bg-[#D9F056] text-[#0F1412] font-semibold shadow-[inset_0_1.5px_0_rgba(255,255,255,0.65),inset_0_-1.5px_0_rgba(15,20,18,0.14),0_6px_14px_-8px_rgba(15,20,18,0.2)]'
                      : 'border border-[#E5DDD2] bg-white text-[#4C5B53] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_6px_-4px_rgba(15,20,18,0.1)] hover:border-[#0F1412]/25 hover:text-[#0F1412]'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Wide Single-Viewport 3-Column Asymmetric Editorial Showcase */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isAllMode = filter === 'Todos';
              const spanClass = !isAllMode
                ? 'lg:col-span-12'
                : index === 0
                ? 'lg:col-span-5'
                : index === 1
                ? 'lg:col-span-4'
                : 'lg:col-span-3';

              const isSpotlight = !isAllMode && visibleProjects.length === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: SNAPPY_EASE }}
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-[24px] border border-[#E5DDD2] bg-white shadow-[0_20px_50px_-36px_rgba(15,20,18,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_65px_-34px_rgba(15,20,18,0.22)]',
                    spanClass,
                    isSpotlight && 'lg:grid lg:grid-cols-12'
                  )}
                >
                  <div
                    className={cn(
                      'relative overflow-hidden bg-[#ECE4D8]',
                      isSpotlight
                        ? 'min-h-[300px] lg:col-span-7 lg:min-h-[420px]'
                        : 'aspect-[16/10]'
                    )}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full border border-white/75 bg-[#FCF7F2]/92 px-3 py-1 text-[11.5px] font-medium text-[#0F1412] backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#D9F056] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div
                    className={cn(
                      'flex flex-1 flex-col justify-between p-5 sm:p-6',
                      isSpotlight && 'lg:col-span-5 lg:p-8'
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#65766C]">
                        <MapPin
                          weight="fill"
                          className="h-3.5 w-3.5 text-[#4A5E12]"
                        />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-medium text-[#0F1412] sm:text-xl leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#4C5B53]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EFE7DC] pt-4">
                      <span className="rounded-full bg-[#F5EFE7] px-3 py-1 font-mono text-[11.5px] font-medium text-[#0F1412]">
                        {project.capacity}
                      </span>
                      <span className="rounded-full bg-[#D9F056]/65 px-3 py-1 font-mono text-[11.5px] font-semibold text-[#1B2405]">
                        {project.saving}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
