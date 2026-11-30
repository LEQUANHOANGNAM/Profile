import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Wrench,
} from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

export default function ExperienceSection({ items, meta }) {
  const [collapsedIds, setCollapsedIds] = useState({});

  const toggleProject = (id) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allProjectIds = items.flatMap((exp) => exp.projects.map((p) => p.id));
  const anyCollapsed = allProjectIds.some((id) => collapsedIds[id]);

  const toggleAll = () => {
    if (anyCollapsed) {
      setCollapsedIds({});
    } else {
      const next = {};
      allProjectIds.forEach((id) => {
        next[id] = true;
      });
      setCollapsedIds(next);
    }
  };

  return (
    <section id="experience" className="relative scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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

            <button
              type="button"
              onClick={toggleAll}
              className="no-print inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:bg-slate-800"
            >
              {anyCollapsed ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>{meta.expandAll}</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>{meta.collapseAll}</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        <div className="mt-8 space-y-8">
          {items.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 90}>
              <article className="print-reset-card group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-soft backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg dark:border-slate-800 dark:bg-card-dark/90 dark:shadow-soft-dark dark:hover:border-sky-500/40 sm:p-7">
                {/* Glowing left timeline accent */}
                <div
                  aria-hidden="true"
                  className="no-print absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-600 via-cyan-400 to-indigo-500 opacity-70 transition-opacity duration-300 group-hover:opacity-100 dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-400"
                />

                {/* Role & Company Header */}
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-110 dark:bg-sky-500/10 dark:text-sky-400">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            index === 0
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-base font-semibold text-slate-700 dark:text-slate-200">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 sm:flex-col sm:items-end sm:gap-1.5 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                {/* Sub-Projects */}
                <div className="mt-5 space-y-4">
                  {exp.projects.map((proj) => {
                    const isCollapsed = !!collapsedIds[proj.id];
                    return (
                      <TiltCard
                        key={proj.id}
                        maxTilt={1.5}
                        className="print-break-inside-avoid rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 hover:border-blue-300/80 sm:p-5 dark:border-slate-800 dark:bg-slate-900/55 dark:hover:border-sky-500/35"
                      >
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                {proj.name}
                              </h4>
                              <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                · {proj.status}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50/90 px-2.5 py-1 font-mono text-xs font-medium text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20"
                              >
                                <span>{proj.urlLabel || meta.liveSite}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleProject(proj.id)}
                              className="no-print inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                              aria-label={isCollapsed ? 'Expand project details' : 'Collapse project details'}
                            >
                              {isCollapsed ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronUp className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                          {proj.description}
                        </p>

                        {/* Tech Stack Tags */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {proj.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Bullet achievements (always visible in print) */}
                        <ul
                          className={`mt-4 space-y-2 border-t border-slate-200/70 pt-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300 ${
                            isCollapsed ? 'hidden print:block' : 'block'
                          }`}
                        >
                          {proj.bullets.map((bullet, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </TiltCard>
                    );
                  })}
                </div>

                {/* Engineering Practices Callout */}
                {exp.practices && exp.practices.length > 0 && (
                  <div className="print-break-inside-avoid mt-5 rounded-xl border border-slate-200/80 bg-slate-100/60 p-4 dark:border-slate-800 dark:bg-slate-900/40">
                    <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      <Wrench className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                      <span>{meta.engineeringPractices}</span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {exp.practices.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
