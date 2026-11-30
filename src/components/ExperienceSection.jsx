import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  Wrench,
  Compass,
} from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

export default function ExperienceSection({ items, meta }) {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-400">
            {meta.eyebrow}
          </p>
          <h2 className="mt-2 bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-transparent sm:text-4xl">
            {meta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-slate-300/85">
            {meta.subtitle}
          </p>
        </Reveal>

        {/* Cosmic Constellation Timeline */}
        <div className="relative mt-10 space-y-8 md:pl-10">
          {/* Glowing vertical constellation spine */}
          <div
            aria-hidden="true"
            className="no-print absolute bottom-4 left-3 top-4 hidden w-px bg-gradient-to-b from-sky-400 via-violet-500/70 to-transparent md:block"
          />

          {items.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 100}>
              <div className="relative">
                {/* Glowing star node on spine */}
                <div
                  aria-hidden="true"
                  className="no-print absolute -left-10 top-7 hidden h-6 w-6 items-center justify-center rounded-full border border-sky-400/50 bg-[#050A18] shadow-[0_0_18px_rgba(56,189,248,0.6)] md:flex"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      index === 0 ? 'bg-emerald-400' : 'bg-sky-400'
                    }`}
                  />
                </div>

                <TiltCard
                  as="article"
                  maxTilt={1.8}
                  className="cosmic-card print-reset-card print-break-inside-avoid rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-400/25">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-xl font-bold leading-snug text-white">
                          {exp.role}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            index === 0
                              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
                              : 'bg-violet-500/15 text-violet-200 ring-1 ring-violet-400/25'
                          }`}
                        >
                          {exp.status}
                        </span>
                      </div>
                      <p className="mt-2 text-base font-semibold text-sky-200/90">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs tabular-nums text-slate-300/90 sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-medium text-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-sky-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-violet-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Core Mandate */}
                  <div className="mt-5 rounded-2xl border border-sky-400/15 bg-sky-500/[0.04] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
                      <Compass className="h-3.5 w-3.5" />
                      {meta.mandateLabel}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-slate-200">{exp.mandate}</p>
                  </div>

                  {/* Key Engineering Ownership */}
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {meta.ownershipLabel}
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.7] text-slate-200/95">
                      {exp.ownership.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Engineering Practices + Shipped Products */}
                  <div className="mt-5 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-300/85">
                      <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>
                        <strong className="font-semibold text-slate-100">{meta.practicesLabel}: </strong>
                        {exp.practices}
                      </span>
                    </div>

                    {exp.products && exp.products.length > 0 && (
                      <div className="flex shrink-0 flex-wrap gap-2">
                        {exp.products.map((prod) => (
                          <a
                            key={prod.name}
                            href={prod.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-sky-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-500/10"
                          >
                            <span>{prod.name}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
