import React, { useState } from 'react';
import {
  ExternalLink,
  Layers,
  CheckCircle2,
  AlertCircle,
  Cpu,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Store,
  Blocks,
  GraduationCap,
  Calendar,
} from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

const SYSTEM_ICONS = {
  commerce: ShoppingBag,
  storefront: Store,
  marketplace: Blocks,
  design: Layers,
  capstone: GraduationCap,
};

const ACCENT_STYLES = {
  sky: {
    topLine: 'from-sky-400 via-blue-400 to-cyan-300',
    badge: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    stageLabel: 'text-sky-400',
    dot: 'bg-sky-400 shadow-[0_0_8px_#38bdf8]',
    pipelineBorder: 'border-sky-400/20 from-sky-950/35 via-[#070D1D]/80 to-blue-950/25',
  },
  violet: {
    topLine: 'from-violet-400 via-purple-400 to-sky-400',
    badge: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
    stageLabel: 'text-violet-300',
    dot: 'bg-violet-400 shadow-[0_0_8px_#a78bfa]',
    pipelineBorder: 'border-violet-400/20 from-violet-950/35 via-[#070D1D]/80 to-indigo-950/25',
  },
  cyan: {
    topLine: 'from-cyan-300 via-sky-400 to-violet-400',
    badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
    stageLabel: 'text-cyan-300',
    dot: 'bg-cyan-300 shadow-[0_0_8px_#67e8f9]',
    pipelineBorder: 'border-cyan-400/20 from-cyan-950/35 via-[#070D1D]/80 to-violet-950/25',
  },
  indigo: {
    topLine: 'from-indigo-400 via-sky-400 to-transparent',
    badge: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
    stageLabel: 'text-indigo-300',
    dot: 'bg-indigo-400 shadow-[0_0_8px_#818cf8]',
    pipelineBorder: 'border-indigo-400/20 from-indigo-950/30 via-[#070D1D]/80 to-slate-950/25',
  },
  emerald: {
    topLine: 'from-emerald-400 via-cyan-400 to-transparent',
    badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    stageLabel: 'text-emerald-300',
    dot: 'bg-emerald-400 shadow-[0_0_8px_#34d399]',
    pipelineBorder: 'border-emerald-400/20 from-emerald-950/30 via-[#070D1D]/80 to-slate-950/25',
  },
};

function SystemCard({ sys, meta, isCoreLayout, isHidden, onToggle }) {
  const accent = ACCENT_STYLES[sys.accent] || ACCENT_STYLES.sky;
  const CategoryIcon = SYSTEM_ICONS[sys.icon] || Layers;

  return (
    <TiltCard
      as="article"
      className="cosmic-card print-reset-card print-break-inside-avoid flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7"
    >
      {/* Top luminous gradient hairline */}
      <div
        aria-hidden="true"
        className={`no-print pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent.topLine}`}
      />

      <div>
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${accent.badge}`}
              >
                <CategoryIcon className="h-3.5 w-3.5 shrink-0 opacity-90" />
                <span>{sys.code}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium tabular-nums text-slate-300">
                {sys.statusTone === 'live' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                )}
                {sys.statusTone === 'active' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
                )}
                {sys.statusTone === 'date' && (
                  <Calendar className="h-3 w-3 text-slate-400" />
                )}
                <span>{sys.period}</span>
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-[-0.01em] text-white sm:text-2xl">
              {sys.title}
            </h3>
            <p className="mt-1.5 text-[13px] font-semibold text-sky-300/95 sm:text-sm">
              {sys.role} <span className="text-slate-500">·</span>{' '}
              <span className="font-normal text-slate-300/80">{sys.organization}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {sys.url && (
              <a
                href={sys.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-200 transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-400/20 hover:text-white"
              >
                <span>{sys.urlLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onToggle(sys.id)}
              className="no-print inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
              aria-label={isHidden ? meta.toggleDeepDive : meta.hideDeepDive}
            >
              {isHidden ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scope & Problem Statement */}
        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300/95">
            <AlertCircle className="h-3.5 w-3.5" />
            {meta.problemLabel}
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-slate-200/95">{sys.problem}</p>
        </div>

        {/* 4-Stage Visual Architecture Pipeline (Equal on all 3 Core Commerce Systems) */}
        {sys.pipeline && (
          <div
            className={`mt-5 rounded-2xl border bg-gradient-to-br p-4 sm:p-5 ${accent.pipelineBorder}`}
          >
            <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${accent.stageLabel}`}>
              <Cpu className="h-3.5 w-3.5" />
              {meta.pipelineLabel}
            </p>
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {sys.pipeline.map((node, nodeIdx) => (
                <div key={node.step} className="relative flex items-center gap-2">
                  <div className="flex-1 rounded-xl border border-white/10 bg-[#050A18]/90 p-3.5 transition hover:border-sky-400/50">
                    <span className={`font-mono text-[11px] font-semibold tracking-wider ${accent.stageLabel}`}>
                      STEP {node.step}
                    </span>
                    <p className="mt-1 font-display text-[13px] font-semibold leading-snug text-white">
                      {node.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
                      {node.detail}
                    </p>
                  </div>
                  {nodeIdx < sys.pipeline.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-sky-400/60 lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture & Outcomes */}
        <div
          className={`mt-5 grid gap-5 ${
            isCoreLayout ? 'lg:grid-cols-12' : 'grid-cols-1'
          } ${isHidden ? 'hidden print:grid' : 'grid'}`}
        >
          <div className={isCoreLayout ? 'lg:col-span-7' : ''}>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              {meta.architectureLabel}
            </p>
            <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.7] text-slate-200/95">
              {sys.architecture.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.05] p-4 ${
              isCoreLayout ? 'lg:col-span-5' : ''
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {meta.impactLabel}
            </p>
            <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.7] text-slate-100">
              {sys.outcomes.map((out, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
        {sys.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-white"
          >
            {tech}
          </span>
        ))}
      </div>
    </TiltCard>
  );
}

export default function ProjectsSection({ systems, meta }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [collapsed, setCollapsed] = useState({});

  const filteredSystems =
    activeFilter === 'all'
      ? systems
      : systems.filter((sys) => sys.categories.includes(activeFilter));

  const coreSystems = filteredSystems.filter((s) => s.tier === 'core');
  const additionalSystems = filteredSystems.filter((s) => s.tier !== 'core');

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
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                {meta.eyebrow}
              </p>
              <h2 className="mt-2 bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-transparent sm:text-4xl">
                {meta.title}
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-slate-300/85">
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

        {/* TIER 1: Core Commerce Suite — BuddhaZon, FashionUp, OpenGate (100% EQUAL FLAGSHIP STATURE) */}
        {coreSystems.length > 0 && (
          <div className="mt-10">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-sky-400/50 to-transparent" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                  {meta.coreSuiteBadge}
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-violet-400/50 to-transparent" />
              </div>
            </Reveal>

            <div className="space-y-6">
              {coreSystems.map((sys, idx) => (
                <Reveal key={sys.id} delay={idx * 70}>
                  <SystemCard
                    sys={sys}
                    meta={meta}
                    isCoreLayout
                    isHidden={!!collapsed[sys.id]}
                    onToggle={toggleDeepDive}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* TIER 2: Balanced 2-Column Row — VibeToBox (AI Frontend) & Boarding House (Capstone) */}
        {additionalSystems.length > 0 && (
          <div className="mt-12">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-indigo-400/40 to-transparent" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-300">
                  {meta.additionalBadge}
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-emerald-400/40 to-transparent" />
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-2">
              {additionalSystems.map((sys, idx) => (
                <Reveal key={sys.id} delay={idx * 80}>
                  <SystemCard
                    sys={sys}
                    meta={meta}
                    isCoreLayout={false}
                    isHidden={!!collapsed[sys.id]}
                    onToggle={toggleDeepDive}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
