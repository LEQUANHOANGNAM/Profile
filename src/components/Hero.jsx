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
} from 'lucide-react';
import { PROFILE_META } from '../data/cvData';

function ProfileAvatar() {
  const [srcIndex, setSrcIndex] = useState(0);
  const currentSrc = PROFILE_META.avatarSources[srcIndex];

  if (!currentSrc) {
    return (
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 font-display text-2xl font-extrabold tracking-tight text-white shadow-soft sm:h-28 sm:w-28 dark:border-slate-700">
        {PROFILE_META.initials}
      </div>
    );
  }

  return (
    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-slate-100 shadow-soft ring-1 ring-slate-200 sm:h-28 sm:w-28 dark:border-slate-800 dark:bg-slate-900 dark:ring-slate-700">
      <img
        src={currentSrc}
        alt={PROFILE_META.name}
        className="h-full w-full object-cover object-top"
        onError={() => setSrcIndex((idx) => idx + 1)}
      />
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
      {/* Subtle radial glow behind hero */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-sky-500/10"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="print-reset-card rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-soft backdrop-blur sm:p-8 dark:border-slate-800 dark:bg-card-dark/95 dark:shadow-soft-dark">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <ProfileAvatar />

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="no-print absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {data.availability}
                </div>

                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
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
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <Mail className="h-4 w-4" />
                <span>{data.ctaContact}</span>
              </a>
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Printer className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span>{data.ctaPrint}</span>
              </button>
            </div>
          </div>

          {/* Contact Metadata Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-slate-100 py-4 text-sm text-slate-600 dark:border-slate-800/90 dark:text-slate-300">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE_META.email, 'email')}
              className="group inline-flex items-center gap-2 rounded-lg transition hover:text-blue-600 dark:hover:text-sky-400"
              title="Click to copy email"
            >
              <Mail className="h-4 w-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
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
              <Phone className="h-4 w-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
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
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-200 dark:hover:text-sky-400"
            >
              <Github className="h-4 w-4 text-slate-400" />
              <span>{PROFILE_META.githubHandle}</span>
              <ArrowUpRight className="no-print h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE_META.gitlabUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-200 dark:hover:text-sky-400"
            >
              <GitBranch className="h-4 w-4 text-slate-400" />
              <span>{PROFILE_META.gitlabHandle}</span>
              <ArrowUpRight className="no-print h-3.5 w-3.5 opacity-60" />
            </a>
          </div>

          {/* Summary */}
          <p className="mt-5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            {data.summary}
          </p>

          {/* Impact Metrics Strip */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {data.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-500/30"
              >
                <div className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {item.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
