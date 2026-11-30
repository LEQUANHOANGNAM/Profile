import React, { useEffect, useRef, useState } from 'react';

export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function TiltCard({ children, className = '', maxTilt = 4, as: Component = 'div', ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (maxTilt > 0) {
      const rotateY = ((x / rect.width) - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - (y / rect.height)) * maxTilt * 2;
      el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function AmbientBackground() {
  const glowRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Cursor-following soft aura */}
      <div
        ref={glowRef}
        className="hidden h-[480px] w-[480px] rounded-full bg-blue-500/[0.06] blur-3xl transition-transform duration-300 ease-out md:block dark:bg-sky-400/[0.07]"
      />

      {/* Drifting ambient aurora orbs */}
      <div className="animate-orb-a absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl dark:bg-sky-500/15" />
      <div className="animate-orb-b absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl dark:bg-violet-500/15" />
      <div className="animate-orb-a absolute bottom-12 left-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10" />
    </div>
  );
}
