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
        className="relative scroll-mt-20 border-t border-slate-200/80 bg-slate-100/50 py-14 sm:py-16 dark:border-slate-800/80 dark:bg-slate-950/40"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              {eduMeta.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {eduMeta.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              {eduMeta.subtitle}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-12">
            {/* Education Card */}
            <Reveal delay={60} className="md:col-span-7">
              <TiltCard
                maxTilt={3.5}
                className="print-reset-card print-break-inside-avoid h-full rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-soft backdrop-blur-sm hover:border-blue-300 dark:border-slate-800 dark:bg-card-dark/90 dark:shadow-soft-dark dark:hover:border-sky-500/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-sky-500/10 dark:text-sky-400">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {education.degree}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {education.school}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <Award className="h-3.5 w-3.5" />
                    <span>
                      {eduMeta.gpaLabel}: {education.gpa}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {education.location}
                  </span>
                </div>
              </TiltCard>
            </Reveal>

            {/* Languages Card */}
            <Reveal delay={140} className="md:col-span-5">
              <TiltCard
                maxTilt={3.5}
                className="print-reset-card print-break-inside-avoid h-full rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-soft backdrop-blur-sm hover:border-blue-300 dark:border-slate-800 dark:bg-card-dark/90 dark:shadow-soft-dark dark:hover:border-sky-500/40"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-sky-400">
                    <Languages className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {eduMeta.languagesTitle}
                  </h3>
                </div>

                <div className="mt-5 space-y-3.5">
                  {education.languages.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-3.5 transition hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-sky-500/30"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {item.name}
                        </span>
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-semibold text-blue-700 dark:bg-sky-500/10 dark:text-sky-300">
                          {item.level}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact CTA + Footer */}
      <footer className="no-print relative border-t border-slate-200/80 py-14 dark:border-slate-800/80">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-7 text-white shadow-soft-dark sm:p-10">
              {/* Floating aurora glows inside CTA */}
              <div
                aria-hidden="true"
                className="animate-orb-a pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="animate-orb-b pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                    {contactMeta.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {contactMeta.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {contactMeta.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE_META.email)}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{contactMeta.copyEmail}</span>
                    <Copy className="h-3.5 w-3.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE_META.phone)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800"
                  >
                    <Phone className="h-4 w-4 text-sky-400" />
                    <span>{PROFILE_META.phone}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:-translate-y-0.5 hover:bg-sky-500/25"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{contactMeta.downloadPdf}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} {PROFILE_META.name}. Built with ReactJS & Tailwind CSS.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_META.gitlabUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>GitLab</span>
              </a>
              <a
                href={`mailto:${PROFILE_META.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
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
