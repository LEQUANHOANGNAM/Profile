import React, { useState } from 'react';
import { Moon, Sun, Printer, Menu, X, Globe } from 'lucide-react';
import { PROFILE_META } from '../data/cvData';

export default function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  scrollProgress = 0,
  labels,
  onPrint,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: labels.overview },
    { id: 'experience', label: labels.experience },
    { id: 'projects', label: labels.projects },
    { id: 'skills', label: labels.skills },
    { id: 'education', label: labels.education },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-surface-light/80 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-surface-dark/80">
      {/* Live Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 transition-[width] duration-150 ease-out dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-400"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={PROFILE_META.name}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-slate-900 to-blue-800 font-display text-xs font-extrabold tracking-tight text-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 dark:from-sky-400 dark:to-blue-600 dark:text-slate-950">
            {PROFILE_META.initials}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold leading-none text-slate-900 dark:text-white">
              {PROFILE_META.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              full-stack.dev
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:-translate-y-0.5 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:bg-slate-800"
            title="Switch language (EN / VI)"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
            <span>{lang === 'en' ? 'EN' : 'VI'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/90 text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:bg-slate-800"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="btn-shimmer hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] sm:inline-flex dark:from-sky-400 dark:to-blue-500 dark:text-slate-950"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{labels.printPdf}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrint();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <Printer className="h-4 w-4" />
              <span>{labels.printPdf}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
