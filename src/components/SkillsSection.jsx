import React from 'react';
import {
  Server,
  Layout,
  PlugZap,
  Database,
  Container,
  Workflow,
} from 'lucide-react';
import { Reveal, TiltCard } from './MotionPrimitives';

const ICON_MAP = {
  backend: Server,
  frontend: Layout,
  integrations: PlugZap,
  database: Database,
  devops: Container,
  practices: Workflow,
};

export default function SkillsSection({ groups, meta }) {
  return (
    <section
      id="skills"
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Server;
            return (
              <Reveal key={group.id} delay={idx * 70}>
                <TiltCard
                  maxTilt={4.5}
                  className="cosmic-card print-reset-card print-break-inside-avoid h-full rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-sky-300 ring-1 ring-sky-400/25">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-[15px] font-semibold text-white sm:text-base">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  {group.focus && (
                    <span className="mt-3 inline-block rounded-md bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                      {group.focus}
                    </span>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#060C1D]/90 px-2.5 py-1.5 text-[13px] font-medium text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white hover:shadow-[0_0_14px_rgba(56,189,248,0.22)]"
                      >
                        {skill}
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
