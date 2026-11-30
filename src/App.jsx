import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CV_CONTENT } from './data/cvData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationContact from './components/EducationContact';
import { AmbientBackground } from './components/MotionPrimitives';

const SECTION_IDS = ['overview', 'experience', 'projects', 'skills', 'education'];

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('cv-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('cv-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [activeSection, setActiveSection] = useState('overview');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('cv-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('cv-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'overview';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = CV_CONTENT[lang] || CV_CONTENT.en;

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement('textarea');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setToast(`${content.nav.copied}: ${text}`);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-surface-light text-slate-900 transition-colors dark:bg-surface-dark dark:text-slate-100">
      <AmbientBackground />

      <div className="relative z-10">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          labels={content.nav}
          onPrint={handlePrint}
        />

        <main>
          <Hero data={content.hero} onCopy={handleCopy} onPrint={handlePrint} />
          <ExperienceSection items={content.experience} meta={content.sections.experience} />
          <ProjectsSection projects={content.featuredProjects} meta={content.sections.projects} />
          <SkillsSection groups={content.skills} meta={content.sections.skills} />
          <EducationContact
            education={content.education}
            eduMeta={content.sections.education}
            contactMeta={content.sections.contact}
            onCopy={handleCopy}
            onPrint={handlePrint}
          />
        </main>
      </div>

      {/* Clipboard Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900"
        >
          <Check className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
