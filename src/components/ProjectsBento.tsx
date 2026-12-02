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
    <section id="projetos" className="bg-[#FCF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-xl">
            <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-5xl leading-[1.06]">
              Projetos desenhados para o clima real de Viseu.
            </h2>
          </Reveal>

          {/* Light Filter Pills (#D9F056 active state, zero black fills) */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 active:scale-[0.97]',
                    active
                      ? 'bg-[#D9F056] text-[#0F1412] font-semibold'
                      : 'border border-[#E5DDD2] bg-white/80 text-[#4C5B53] hover:border-[#0F1412]/25 hover:text-[#0F1412]'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isAllMode = filter === 'Todos';
              const spanClass = !isAllMode
                ? 'md:col-span-12'
                : index === 0
                ? 'md:col-span-7'
                : index === 1
                ? 'md:col-span-5'
                : 'md:col-span-12';

              const isHorizontalCard =
                (!isAllMode && visibleProjects.length === 1) ||
                (isAllMode && index === 2);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: SNAPPY_EASE }}
                  className={cn(
                    'group overflow-hidden rounded-[26px] border border-[#E5DDD2] bg-white shadow-[0_20px_50px_-36px_rgba(15,20,18,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_65px_-34px_rgba(15,20,18,0.22)]',
                    spanClass,
                    isHorizontalCard && 'grid grid-cols-1 md:grid-cols-12'
                  )}
                >
                  {/* Project Photography */}
                  <div
                    className={cn(
                      'relative overflow-hidden bg-[#ECE4D8]',
                      isHorizontalCard
                        ? 'min-h-[260px] md:col-span-7 md:min-h-[340px]'
                        : 'aspect-[16/10]'
                    )}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="rounded-full border border-white/70 bg-[#FCF7F2]/92 px-3 py-1 text-xs font-medium text-[#0F1412] backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#D9F056] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F1412] tabular-nums">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Project Narrative & Specs */}
                  <div
                    className={cn(
                      'flex flex-col justify-between p-6 sm:p-7',
                      isHorizontalCard && 'md:col-span-5 md:p-8'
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
                      <h3 className="mt-2.5 text-xl font-medium text-[#0F1412] sm:text-2xl leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B53]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#EFE7DC] pt-4">
                      <span className="rounded-full bg-[#F5EFE7] px-3 py-1.5 font-mono text-xs font-medium text-[#0F1412]">
                        {project.capacity}
                      </span>
                      <span className="rounded-full bg-[#D9F056]/65 px-3 py-1.5 font-mono text-xs font-semibold text-[#1B2405]">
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
