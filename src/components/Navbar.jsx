import React, { useState } from 'react';
import { Moon, Sun, Printer, Menu, X, Globe } from 'lucide-react';
import { PROFILE_META } from '../data/cvData';

export default function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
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
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-surface-light/85 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-surface-dark/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={PROFILE_META.name}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-display text-xs font-extrabold tracking-tight text-white shadow-sm transition-transform group-hover:scale-105 dark:bg-blue-500 dark:text-slate-950">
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
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            title="Switch language (EN / VI)"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
            <span>{lang === 'en' ? 'EN' : 'VI'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98] sm:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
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
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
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
