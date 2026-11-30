import React, { useState } from 'react';
import {
  ExternalLink,
  Layers,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Cpu,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

export default function ProjectsSection({ systems, meta }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [collapsed, setCollapsed] = useState({});

  const filteredSystems =
    activeFilter === 'all'
      ? systems
      : systems.filter((sys) => sys.categories.includes(activeFilter));

  const toggleDeepDive = (id) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="systems"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                {meta.eyebrow}
              </p>
              <h2 className="mt-2 bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text font-display text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                {meta.title}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400">
                {meta.subtitle}
              </p>
            </div>

            <div
              className="no-print inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0A1020]/85 p-1.5 backdrop-blur-md"
              role="tablist"
              aria-label="Filter engineering systems"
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
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                        : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {filteredSystems.map((sys, idx) => {
            const isFlagship = !!sys.featured && activeFilter === 'all';
            const isHidden = !!collapsed[sys.id];

            return (
              <Reveal
                key={sys.id}
                delay={idx * 75}
                className={isFlagship ? 'lg:col-span-2' : ''}
              >
                <TiltCard
                  as="article"
                  maxTilt={isFlagship ? 1.6 : 3}
                  className="cosmic-card print-reset-card print-break-inside-avoid flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7"
                >
                  {/* Top cosmic accent bar */}
                  <div
                    aria-hidden="true"
                    className={`no-print pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                      isFlagship
                        ? 'from-sky-400 via-cyan-300 to-violet-500'
                        : 'from-transparent via-sky-400/50 to-transparent'
                    }`}
                  />

                  <div>
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-300">
                            {isFlagship ? (
                              <Sparkles className="h-3 w-3 text-cyan-300" />
                            ) : (
                              <Layers className="h-3 w-3 text-sky-400" />
                            )}
                            {sys.code}
                          </span>
                          <span className="font-mono text-xs text-slate-400">{sys.period}</span>
                        </div>
                        <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                          {sys.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-violet-300/90 sm:text-sm">
                          {sys.role} <span className="text-slate-500">·</span>{' '}
                          <span className="font-normal text-slate-400">{sys.organization}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {sys.url && (
                          <a
                            href={sys.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-200 transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-400/20 hover:text-white"
                          >
                            <span>{sys.urlLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleDeepDive(sys.id)}
                          className="no-print inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                          aria-label={isHidden ? meta.toggleDeepDive : meta.hideDeepDive}
                        >
                          {isHidden ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronUp className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Problem Statement */}
                    <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300/90">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {meta.problemLabel}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{sys.problem}</p>
                    </div>

                    {/* Visual Architecture Pipeline for Flagship System */}
                    {sys.pipeline && (
                      <div className="mt-5 rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-950/35 via-[#070D1D]/80 to-violet-950/30 p-4 sm:p-5">
                        <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-sky-300">
                          <Cpu className="h-3.5 w-3.5" />
                          {meta.pipelineLabel}
                        </p>
                        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          {sys.pipeline.map((node, nodeIdx) => (
                            <div key={node.step} className="relative flex items-center gap-2">
                              <div className="flex-1 rounded-xl border border-white/10 bg-[#050A18]/90 p-3 shadow-inner transition hover:border-sky-400/50">
                                <span className="font-mono text-[10px] font-bold text-sky-400">
                                  STAGE {node.step}
                                </span>
                                <p className="mt-0.5 font-display text-xs font-bold text-white">
                                  {node.title}
                                </p>
                                <p className="mt-1 font-mono text-[10px] leading-snug text-slate-400">
                                  {node.detail}
                                </p>
                              </div>
                              {nodeIdx < sys.pipeline.length - 1 && (
                                <ArrowRight className="hidden h-4 w-4 shrink-0 text-sky-400/70 lg:block" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Architecture & Production Outcomes */}
                    <div
                      className={`mt-5 grid gap-5 ${
                        isFlagship ? 'lg:grid-cols-12' : 'grid-cols-1'
                      } ${isHidden ? 'hidden print:grid' : 'grid'}`}
                    >
                      <div className={isFlagship ? 'lg:col-span-7' : ''}>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-400">
                          {meta.architectureLabel}
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                          {sys.architecture.map((point, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`rounded-2xl border border-emerald-400/15 bg-emerald-500/[0.04] p-4 ${
                          isFlagship ? 'lg:col-span-5' : ''
                        }`}
                      >
                        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                          {meta.impactLabel}
                        </p>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                          {sys.outcomes.map((out, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{out}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Stack Footer */}
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                    {sys.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:text-sky-200"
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
