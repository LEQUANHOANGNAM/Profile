import React, { useState } from 'react';
import { Printer, Menu, X, Globe, Sparkles } from 'lucide-react';
import { PROFILE_META } from '../data/cvData';

export default function Navbar({
  lang,
  onToggleLang,
  activeSection,
  scrollProgress = 0,
  labels,
  onPrint,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: labels.overview },
    { id: 'systems', label: labels.systems },
    { id: 'experience', label: labels.experience },
    { id: 'skills', label: labels.skills },
    { id: 'education', label: labels.education },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.08] bg-[#030712]/75 backdrop-blur-2xl">
      {/* Cosmic Gradient Scroll Progress Bar */}
      <div aria-hidden="true" className="h-[2.5px] w-full bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={PROFILE_META.name}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600 font-display text-xs font-extrabold tracking-tight text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
            {PROFILE_META.initials}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold leading-none text-white">
              {PROFILE_META.name}
            </p>
            <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-sky-300/80">
              <Sparkles className="h-2.5 w-2.5" />
              <span>engineer.portfolio</span>
            </p>
          </div>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 md:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-400/20 to-violet-400/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.2)] ring-1 ring-sky-400/40'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100'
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.08]"
            title="Switch language (EN / VI)"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <span>{lang === 'en' ? 'EN' : 'VI'}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="btn-shimmer hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(56,189,248,0.55)] active:scale-[0.98] sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{labels.printPdf}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050914]/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30'
                    : 'text-slate-300 hover:bg-white/[0.05]'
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
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-3 py-2.5 text-sm font-bold text-slate-950"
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
