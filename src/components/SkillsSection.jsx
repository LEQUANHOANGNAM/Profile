import React from 'react';
import {
  Server,
  Layout,
  PlugZap,
  Database,
  Container,
  Workflow,
} from 'lucide-react';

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
      className="scroll-mt-20 border-t border-slate-200/80 py-14 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
          {meta.eyebrow}
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {meta.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {meta.subtitle}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const Icon = ICON_MAP[group.id] || Server;
            return (
              <div
                key={group.id}
                className="print-reset-card print-break-inside-avoid rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft transition hover:border-blue-200 dark:border-slate-800 dark:bg-card-dark dark:shadow-soft-dark dark:hover:border-sky-500/30"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
