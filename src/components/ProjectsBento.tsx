import { useState } from 'react';
import { MapPin } from '@phosphor-icons/react';
import { PROJECTS, type ProjectCase } from '../data/geosolar';
import { Reveal } from './ui/Primitives';
import { cn } from '../lib/cn';

const CATEGORIES = ['Todos', 'Residencial', 'Empresarial', 'Climatização'] as const;

export function ProjectsBento() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('Todos');

  const visibleProjects: ProjectCase[] =
    filter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const isSingle = visibleProjects.length === 1;

  return (
    <section
      id="projetos"
      className="flex min-h-[88dvh] flex-col justify-center bg-[#FCF7F2] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight text-[#0F1412] sm:text-[2.75rem] leading-[1.06]">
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
                    'rounded-[10px] px-4 py-2 text-xs font-medium transition-[background-color,border-color,transform,box-shadow] duration-200 active:scale-[0.97]',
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

        {/* Balanced, Zero-Reflow Architectural Grid */}
        <div
          className={cn(
            'mt-9 grid gap-6',
            isSingle ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
          )}
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={cn(
                'group flex flex-col overflow-hidden rounded-[24px] border border-[#E5DDD2] bg-white shadow-[0_20px_50px_-38px_rgba(15,20,18,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-[#D4C9BC] hover:shadow-[0_26px_60px_-34px_rgba(15,20,18,0.22)]',
                isSingle && 'md:grid md:grid-cols-12'
              )}
            >
              <div
                className={cn(
                  'relative overflow-hidden bg-[#ECE4D8]',
                  isSingle
                    ? 'min-h-[300px] md:col-span-7 md:min-h-[430px]'
                    : 'aspect-[4/3]'
                )}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="rounded-full border border-white/80 bg-[#FCF7F2]/94 px-3 py-1 text-[11.5px] font-medium text-[#0F1412] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="rounded-full bg-[#D9F056] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F1412] tabular-nums">
                    {project.year}
                  </span>
                </div>
              </div>

              <div
                className={cn(
                  'flex flex-1 flex-col justify-between p-6',
                  isSingle && 'md:col-span-5 md:p-9'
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
                  <h3
                    className={cn(
                      'mt-2.5 font-display font-medium text-[#0F1412] leading-snug',
                      isSingle ? 'text-2xl sm:text-3xl' : 'text-xl'
                    )}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4C5B53]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#EFE7DC] pt-4">
                  <span className="rounded-full bg-[#F5EFE7] px-3 py-1.5 font-mono text-[11.5px] font-medium text-[#0F1412]">
                    {project.capacity}
                  </span>
                  <span className="rounded-full bg-[#D9F056]/75 px-3 py-1.5 font-mono text-[11.5px] font-semibold text-[#1B2405]">
                    {project.saving}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
