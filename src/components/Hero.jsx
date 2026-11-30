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
  Sparkles,
} from 'lucide-react';
import { PROFILE_META } from '../data/cvData';
import { Reveal, TiltCard } from './MotionPrimitives';

const FLOATING_CHIPS = [
  { label: 'Laravel', delay: '0s' },
  { label: 'ReactJS', delay: '0.7s' },
  { label: 'TikTok Shop API', delay: '1.4s' },
  { label: 'Gemini AI', delay: '2.1s' },
  { label: 'WebSockets', delay: '2.8s' },
  { label: 'PayOS · VNPay', delay: '3.5s' },
  { label: 'Docker & CI/CD', delay: '4.2s' },
];

function ProfileAvatar() {
  const [srcIndex, setSrcIndex] = useState(0);
  const currentSrc = PROFILE_META.avatarSources[srcIndex];

  return (
    <div className="animate-float-slow relative shrink-0">
      {/* Animated halo ring */}
      <div
        aria-hidden="true"
        className="no-print animate-pulse-ring absolute -inset-1.5 rounded-[22px] bg-gradient-to-tr from-blue-600/40 via-cyan-400/35 to-indigo-500/40 blur-md dark:from-sky-400/40 dark:via-cyan-300/30 dark:to-violet-500/40"
      />
      {!currentSrc ? (
        <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 font-display text-2xl font-extrabold tracking-tight text-white shadow-soft sm:h-28 sm:w-28 dark:border-slate-700">
          {PROFILE_META.initials}
        </div>
      ) : (
        <div className="relative h-24 w-24 overflow-hidden rounded-2xl border-2 border-white bg-slate-100 shadow-lg ring-1 ring-blue-500/20 sm:h-28 sm:w-28 dark:border-slate-800 dark:bg-slate-900 dark:ring-sky-400/30">
          <img
            src={currentSrc}
            alt={PROFILE_META.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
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
    <section
      id="overview"
      className="relative scroll-mt-20 overflow-hidden border-b border-slate-200/80 bg-grid-pattern pb-12 pt-10 sm:pb-16 sm:pt-14 dark:border-slate-800/80"
    >
      {/* Floating aurora spotlight behind hero */}
      <div
        aria-hidden="true"
        className="no-print animate-orb-a pointer-events-none absolute -top-28 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/15 via-cyan-400/15 to-indigo-500/15 blur-3xl dark:from-sky-500/15 dark:via-cyan-400/15 dark:to-violet-500/15"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="print-reset-card relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-soft backdrop-blur-xl sm:p-8 dark:border-slate-800/90 dark:bg-card-dark/85 dark:shadow-soft-dark">
            {/* Subtle top luminous hairline */}
            <div
              aria-hidden="true"
              className="no-print pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent dark:via-sky-400/60"
            />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <ProfileAvatar />

                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="no-print absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    {data.availability}
                  </div>

                  <h1 className="mt-3 bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text font-display text-3xl font-extrabold tracking-tight text-transparent animate-gradient-text sm:text-4xl dark:from-white dark:via-sky-300 dark:to-indigo-200 print:text-slate-900">
                    {PROFILE_META.name}
                  </h1>
                  <p className="mt-1 text-lg font-semibold text-blue-600 dark:text-sky-400">
                    {data.role}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                    {data.stackLine}
                  </p>
                </div>
              </div>

              <div className="no-print flex flex-wrap gap-2 sm:flex-col sm:items-end">
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg dark:from-sky-400 dark:via-blue-400 dark:to-indigo-400 dark:text-slate-950"
                >
                  <Mail className="h-4 w-4" />
                  <span>{data.ctaContact}</span>
                </a>
                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:bg-slate-800"
                >
                  <Printer className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  <span>{data.ctaPrint}</span>
                </button>
              </div>
            </div>

            {/* Gently floating core tech chips */}
            <div className="no-print mt-6 flex flex-wrap items-center gap-2">
              {FLOATING_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  style={{ animationDelay: chip.delay }}
                  className="animate-float-medium inline-flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 shadow-sm transition hover:scale-105 hover:border-blue-400 dark:border-sky-500/25 dark:from-sky-500/10 dark:to-indigo-500/10 dark:text-sky-300 dark:hover:border-sky-400/60"
                >
                  <Sparkles className="h-3 w-3 text-blue-500 dark:text-sky-400" />
                  {chip.label}
                </span>
              ))}
            </div>

            {/* Contact Metadata Bar */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-slate-100 py-4 text-sm text-slate-600 dark:border-slate-800/90 dark:text-slate-300">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE_META.email, 'email')}
                className="group inline-flex items-center gap-2 rounded-lg transition hover:text-blue-600 dark:hover:text-sky-400"
                title="Click to copy email"
              >
                <Mail className="h-4 w-4 text-slate-400 transition group-hover:scale-110 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                <span className="font-medium">{PROFILE_META.email}</span>
                <span className="no-print text-slate-400">
                  {copiedKey === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE_META.phone, 'phone')}
                className="group inline-flex items-center gap-2 rounded-lg transition hover:text-blue-600 dark:hover:text-sky-400"
                title="Click to copy phone number"
              >
                <Phone className="h-4 w-4 text-slate-400 transition group-hover:scale-110 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                <span className="font-mono text-[13px] font-medium">{PROFILE_META.phone}</span>
                <span className="no-print text-slate-400">
                  {copiedKey === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  )}
                </span>
              </button>

              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>{data.location}</span>
              </span>

              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <Github className="h-4 w-4 text-slate-400 transition group-hover:scale-110 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                <span>{PROFILE_META.githubHandle}</span>
                <ArrowUpRight className="no-print h-3.5 w-3.5 opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE_META.gitlabUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <GitBranch className="h-4 w-4 text-slate-400 transition group-hover:scale-110 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                <span>{PROFILE_META.gitlabHandle}</span>
                <ArrowUpRight className="no-print h-3.5 w-3.5 opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Summary */}
            <p className="mt-5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {data.summary}
            </p>

            {/* Interactive 3D Tilt Impact Metrics Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {data.highlights.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 75}>
                  <TiltCard
                    maxTilt={5}
                    className="h-full rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white p-4 shadow-sm hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:from-slate-900/80 dark:to-slate-900/40 dark:hover:border-sky-500/40"
                  >
                    <div className="bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text font-display text-xl font-extrabold tracking-tight text-transparent sm:text-2xl dark:from-white dark:to-sky-300 print:text-slate-900">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {item.label}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                      {item.detail}
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
