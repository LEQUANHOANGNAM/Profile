import React, { useState } from 'react';
import { ExternalLink, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

export default function ProjectsSection({ projects, meta }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 border-t border-slate-200/80 bg-slate-100/50 py-14 sm:py-16 dark:border-slate-800/80 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                {meta.eyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {meta.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                {meta.subtitle}
              </p>
            </div>

            <div
              className="no-print inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white/90 p-1 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90"
              role="tablist"
              aria-label="Filter projects"
            >
              {meta.filters.map((filter) => {
                const selected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? 'bg-gradient-to-r from-slate-900 to-blue-900 text-white shadow-sm dark:from-sky-400 dark:to-blue-500 dark:text-slate-950'
                        : 'text-slate-600 hover:-translate-y-0.5 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isGraduation = project.id === 'fp-boarding-house';
            return (
              <Reveal
                key={project.id}
                delay={idx * 75}
                className={idx === 0 && activeFilter === 'all' ? 'md:col-span-2' : ''}
              >
                <TiltCard
                  as="article"
                  maxTilt={3.2}
                  className="print-reset-card print-break-inside-avoid flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-soft backdrop-blur-sm hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-card-dark/90 dark:shadow-soft-dark dark:hover:border-sky-500/45"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ${
                            isGraduation
                              ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
                              : 'bg-blue-50 text-blue-600 dark:bg-sky-500/10 dark:text-sky-400'
                          }`}
                        >
                          {isGraduation ? (
                            <Sparkles className="h-4 w-4" />
                          ) : (
                            <Layers className="h-4 w-4" />
                          )}
                        </span>
                        <div>
                          <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            {project.period}
                          </span>
                          <p className="text-xs font-semibold text-blue-600 dark:text-sky-400">
                            {project.role}
                          </p>
                        </div>
                      </div>

                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
                        >
                          <span>{project.urlLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
                      {project.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-sky-500/15 dark:hover:text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
