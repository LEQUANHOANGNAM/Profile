import React from 'react';
import {
  GraduationCap,
  Languages,
  Mail,
  Phone,
  Github,
  GitBranch,
  Printer,
  Copy,
  Award,
  MapPin,
  Calendar,
} from 'lucide-react';
import { PROFILE_META } from '../data/cvData';
import { Reveal, TiltCard } from './MotionPrimitives';

export default function EducationContact({ education, eduMeta, contactMeta, onCopy, onPrint }) {
  return (
    <>
      <section
        id="education"
        className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
              {eduMeta.eyebrow}
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-transparent sm:text-4xl">
              {eduMeta.title}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-slate-300/85">
              {eduMeta.subtitle}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {/* Education Card */}
            <Reveal delay={60} className="md:col-span-7">
              <TiltCard
                maxTilt={3.5}
                className="cosmic-card print-reset-card print-break-inside-avoid h-full rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {education.degree}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-sky-200/90">
                        {education.school}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.18)]">
                    <Award className="h-4 w-4" />
                    <span>
                      {eduMeta.gpaLabel}: {education.gpa}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 border-t border-white/[0.08] pt-4 text-[13px] tabular-nums text-slate-300/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    {education.location}
                  </span>
                </div>
              </TiltCard>
            </Reveal>

            {/* Languages Card */}
            <Reveal delay={140} className="md:col-span-5">
              <TiltCard
                maxTilt={3.5}
                className="cosmic-card print-reset-card print-break-inside-avoid h-full rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30">
                    <Languages className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {eduMeta.languagesTitle}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {education.languages.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition hover:border-sky-400/30"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white">
                          {item.name}
                        </span>
                        <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/25">
                          {item.level}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300/85">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cosmic Contact Dock + Footer */}
      <footer className="no-print relative border-t border-white/[0.06] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#0B152C]/95 via-[#090F22]/95 to-[#160D2E]/95 p-8 shadow-[0_25px_70px_-20px_rgba(56,189,248,0.28)] backdrop-blur-xl sm:p-11">
              <div
                aria-hidden="true"
                className="animate-orb-a pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="animate-orb-b pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent"
              />

              <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                    {contactMeta.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.015em] text-white sm:text-3xl">
                    {contactMeta.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-slate-300">
                    {contactMeta.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE_META.email)}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(56,189,248,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(56,189,248,0.6)]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{contactMeta.copyEmail}</span>
                    <Copy className="h-3.5 w-3.5 opacity-75" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE_META.phone)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/[0.1]"
                  >
                    <Phone className="h-4 w-4 text-sky-300" />
                    <span>{PROFILE_META.phone}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-500/25"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{contactMeta.downloadPdf}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-9 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {PROFILE_META.name} · Engineered with ReactJS & Tailwind CSS.
            </p>
            <div className="flex items-center gap-5">
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_META.gitlabUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-violet-300"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>GitLab</span>
              </a>
              <a
                href={`mailto:${PROFILE_META.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE_META.email}</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
