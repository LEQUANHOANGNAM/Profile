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
      { threshold: 0.07, rootMargin: '0px 0px -24px 0px' },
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
      const rotateY = (x / rect.width - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y / rect.height) * maxTilt * 2;
      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -5px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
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

export function GalaxyBackground() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const STAR_COLORS = ['#E0F2FE', '#BAE6FD', '#DDD6FE', '#F8FAFC', '#93C5FD', '#C4B5FD'];
    const starCount = Math.min(180, Math.max(95, Math.floor((width * height) / 9500)));

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.65 + 0.35,
      depth: Math.random() * 0.8 + 0.2,
      baseAlpha: Math.random() * 0.65 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.004,
      vy: -(Math.random() * 0.14 + 0.03),
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    // Occasional shooting stars
    const meteors = [];
    let lastMeteor = performance.now();

    const pointer = { x: width / 2, y: height / 2, tx: 0, ty: 0 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.tx = (e.clientX / width - 0.5) * 24;
      pointer.ty = (e.clientY / height - 0.5) * 24;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 280}px, ${e.clientY - 280}px, 0)`;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      parallaxX += (pointer.tx - parallaxX) * 0.04;
      parallaxY += (pointer.ty - parallaxY) * 0.04;

      // Draw drifting & twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion) {
          s.phase += s.speed;
          s.y += s.vy * s.depth;
          if (s.y < -10) {
            s.y = height + 10;
            s.x = Math.random() * width;
          }
        }

        const alpha = Math.max(0.1, Math.min(1, s.baseAlpha + Math.sin(s.phase) * 0.3));
        const sx = s.x + parallaxX * s.depth;
        const sy = s.y + parallaxY * s.depth;

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        // Subtle star glow for larger stars
        if (s.r > 1.35) {
          ctx.beginPath();
          ctx.arc(sx, sy, s.r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.14;
          ctx.fill();
        }
      }

      // Spawn a subtle shooting star every ~4.5–7.5 seconds
      if (!reducedMotion && now - lastMeteor > 4800 + Math.random() * 2600 && meteors.length < 2) {
        lastMeteor = now;
        meteors.push({
          x: Math.random() * width * 0.8 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: 8 + Math.random() * 5,
          vy: 3.5 + Math.random() * 2.5,
          len: 75 + Math.random() * 55,
          life: 1,
        });
      }

      // Render shooting stars
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.022;

        if (m.life <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.len / 10);
        const tailY = m.y - m.vy * (m.len / 10);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(224, 242, 254, ${m.life * 0.9})`);
        grad.addColorStop(0.4, `rgba(125, 211, 252, ${m.life * 0.45})`);
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Real-time interactive starfield + shooting stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />

      {/* Drifting cosmic nebula clouds */}
      <div className="animate-orb-a absolute -left-32 top-16 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="animate-orb-b absolute -right-28 top-1/4 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="animate-orb-a absolute bottom-10 left-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="animate-orb-b absolute -bottom-24 right-1/4 h-[24rem] w-[24rem] rounded-full bg-fuchsia-600/10 blur-[120px]" />

      {/* Cursor-following cosmic aurora */}
      <div
        ref={glowRef}
        className="hidden h-[560px] w-[560px] rounded-full bg-gradient-to-r from-sky-400/10 via-indigo-400/10 to-violet-400/10 blur-3xl transition-transform duration-300 ease-out md:block"
      />

      {/* Subtle architectural starlight grid */}
      <div className="bg-cosmic-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
    </div>
  );
}
