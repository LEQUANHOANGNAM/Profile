import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Printer,
  Github,
  GitBranch,
  ArrowUpRight,
  Terminal,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { PROFILE_META } from '../data/cvData';
import { Reveal, TiltCard } from './MotionPrimitives';

const ORBIT_STACK = [
  { label: 'Laravel', delay: '0s' },
  { label: 'ReactJS', delay: '0.6s' },
  { label: 'TikTok Shop v202309', delay: '1.2s' },
  { label: 'OAuth 2.0', delay: '1.8s' },
  { label: 'Atomic Queues', delay: '2.4s' },
  { label: 'Gemini AI', delay: '3.0s' },
  { label: 'WebSockets', delay: '3.6s' },
  { label: 'PayOS · VNPay · GHTK', delay: '4.2s' },
  { label: 'Docker · CI/CD', delay: '4.8s' },
];

function OrbitalAvatar() {
  const [srcIndex, setSrcIndex] = useState(0);
  const currentSrc = PROFILE_META.avatarSources[srcIndex];

  return (
    <div className="animate-float-slow relative mx-auto flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
      {/* Deep cosmic glow behind avatar */}
      <div
        aria-hidden="true"
        className="no-print animate-pulse-aura absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500/45 via-blue-500/30 to-violet-500/45 blur-2xl"
      />

      {/* Outer rotating cosmic orbit ring */}
      <div
        aria-hidden="true"
        className="no-print animate-orbit-slow absolute -inset-3 rounded-full border border-dashed border-sky-400/30"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_10px_#38bdf8]" />
      </div>

      {/* Inner reverse orbit ring */}
      <div
        aria-hidden="true"
        className="no-print animate-orbit-reverse absolute -inset-1 rounded-full border border-violet-400/25"
      >
        <span className="absolute bottom-1 right-2 h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_#e879f9]" />
      </div>

      {/* Avatar Frame */}
      {!currentSrc ? (
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-sky-400/50 bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950 font-display text-3xl font-extrabold text-white shadow-2xl sm:h-32 sm:w-32">
          {PROFILE_META.initials}
        </div>
      ) : (
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-sky-300/60 bg-slate-900 shadow-[0_0_35px_rgba(56,189,248,0.28)] ring-4 ring-[#030712]/80 sm:h-32 sm:w-32">
          <img
            src={currentSrc}
            alt={PROFILE_META.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
            onError={() => setSrcIndex((idx) => idx + 1)}
          />
        </div>
      )}
    </div>
  );
}

export default function Hero({ data, onCopy, onPrint }) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (value, key) => {
    onCopy(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section id="overview" className="relative scroll-mt-20 pb-14 pt-10 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT 7 COLS: Executive Narrative & Actions */}
          <Reveal className="lg:col-span-7">
            <div className="cosmic-card print-reset-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="no-print pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent"
              />

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                    <span className="relative flex h-2 w-2">
                      <span className="no-print absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {data.availability}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400">
                  {data.eyebrow}
                </p>

                <h1 className="mt-2 bg-gradient-to-r from-white via-sky-200 to-violet-300 bg-clip-text font-display text-3xl font-extrabold tracking-tight text-transparent animate-gradient-text sm:text-5xl">
                  {PROFILE_META.name}
                </h1>

                <p className="mt-3 font-display text-lg font-semibold leading-snug text-slate-200 sm:text-xl">
                  <span className="text-slate-400">{data.headlineLead} </span>
                  <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                    {data.headlineAccent}
                  </span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                  {data.summary}
                </p>

                {/* Senior Engineering Pillars */}
                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {data.pillars.map((pillar) => (
                    <div
                      key={pillar}
                      className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-xs font-medium text-slate-200"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons & Contact Strip */}
              <div className="mt-7 border-t border-white/[0.08] pt-5">
                <div className="no-print flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(56,189,248,0.55)]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{data.ctaContact}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE_META.email, 'email-cta')}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/[0.08]"
                  >
                    {copiedKey === 'email-cta' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-sky-400" />
                    )}
                    <span>{data.ctaEmail}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/20"
                  >
                    <Printer className="h-4 w-4 text-violet-300" />
                    <span>{data.ctaPrint}</span>
                  </button>
                </div>

                {/* Compact Direct Metadata */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-400">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE_META.email, 'email')}
                    className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
                  >
                    <Mail className="h-3.5 w-3.5 text-sky-400/80" />
                    <span>{PROFILE_META.email}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE_META.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-sky-400/80" />
                    <span>{PROFILE_META.phone}</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-violet-400/80" />
                    <span>{data.location}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT 5 COLS: Orbital Portrait + Live Telemetry Command Card */}
          <Reveal delay={110} className="lg:col-span-5">
            <TiltCard
              maxTilt={3}
              className="cosmic-card print-reset-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6"
            >
              <div
                aria-hidden="true"
                className="no-print pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl"
              />

              {/* Orbital Portrait */}
              <div className="relative pt-2 text-center">
                <OrbitalAvatar />
                <p className="mt-5 font-display text-base font-bold text-white">{data.role}</p>
                <div className="mt-3 flex items-center justify-center gap-2.5">
                  <a
                    href={PROFILE_META.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                  <a
                    href={PROFILE_META.gitlabUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-300"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>GitLab</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                </div>
              </div>

              {/* Engineering Telemetry Console */}
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#040814]/90 p-4">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-sky-300">
                    <Terminal className="h-3.5 w-3.5" />
                    {data.telemetryTitle}
                  </span>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/25">
                    {data.telemetryStatus}
                  </span>
                </div>

                <dl className="mt-3 space-y-2.5 text-xs">
                  {data.telemetryRows.map((row) => (
                    <div key={row.label} className="flex flex-col gap-0.5">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {row.label}
                      </dt>
                      <dd className="font-medium text-slate-200">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* 4 Cosmic Metric Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.metrics.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 75}>
              <TiltCard
                maxTilt={5}
                className="cosmic-card print-reset-card h-full rounded-2xl p-4 sm:p-5"
              >
                <div className="bg-gradient-to-r from-white via-sky-300 to-violet-300 bg-clip-text font-display text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-bold text-slate-100 sm:text-sm">
                  {metric.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-400">
                  {metric.detail}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Floating Constellation Tech Strip */}
        <Reveal delay={180}>
          <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {ORBIT_STACK.map((chip) => (
              <span
                key={chip.label}
                style={{ animationDelay: chip.delay }}
                className="animate-float-medium inline-flex items-center gap-1.5 rounded-full border border-sky-400/20 bg-[#0B1224]/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-sky-200/90 shadow-[0_0_20px_rgba(56,189,248,0.08)] backdrop-blur-md transition hover:scale-105 hover:border-sky-400/60 hover:text-white"
              >
                <Cpu className="h-3 w-3 text-violet-400" />
                {chip.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
