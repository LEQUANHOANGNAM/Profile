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
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' },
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

/**
 * SpotlightCard (exported as TiltCard for drop-in compatibility):
 * Delivers mouse-tracking cosmic spotlight glow + crisp 2D lift with ZERO 3D text blur.
 */
export function TiltCard({ children, className = '', as: Component = 'div', maxTilt, ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${Math.round(e.clientX - rect.left)}px`);
    el.style.setProperty('--mouse-y', `${Math.round(e.clientY - rect.top)}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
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

    const STAR_COLORS = ['#F8FAFC', '#E0F2FE', '#7DD3FC', '#C4B5FD', '#93C5FD', '#F0ABFC', '#A5F3FC'];

    // Dense 3-layer starfield (distant dust, mid twinkling, bright foreground)
    const starCount = Math.min(480, Math.max(280, Math.floor((width * height) / 3400)));

    const createStar = () => {
      const layer = Math.random();
      const depth = layer < 0.55 ? 0.3 : layer < 0.85 ? 0.72 : 1.25;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: depth > 1 ? Math.random() * 1.45 + 1.1 : depth > 0.5 ? Math.random() * 1.1 + 0.65 : Math.random() * 0.75 + 0.3,
        depth,
        baseAlpha: depth > 1 ? Math.random() * 0.35 + 0.65 : Math.random() * 0.5 + 0.3,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.045 + 0.015,
        vx: (Math.random() * 0.22 + 0.08) * depth,
        vy: -(Math.random() * 0.52 + 0.22) * depth,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        sparkle: depth > 1 && Math.random() > 0.55,
      };
    };

    const stars = Array.from({ length: starCount }, createStar);
    const meteors = [];
    let lastMeteor = performance.now();

    const pointer = { x: -9999, y: -9999, tx: 0, ty: 0, active: false };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.tx = (e.clientX / width - 0.5) * 40;
      pointer.ty = (e.clientY / height - 0.5) * 40;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 280}px, ${e.clientY - 280}px, 0)`;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      parallaxX += (pointer.tx - parallaxX) * 0.06;
      parallaxY += (pointer.ty - parallaxY) * 0.06;

      const nearbyStars = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion) {
          s.phase += s.twinkleSpeed;
          s.x += s.vx;
          s.y += s.vy;

          if (s.y < -12) {
            s.y = height + 12;
            s.x = Math.random() * width;
          }
          if (s.x > width + 12) {
            s.x = -12;
            s.y = Math.random() * height;
          }
        }

        const alpha = Math.max(0.14, Math.min(1, s.baseAlpha + Math.sin(s.phase) * 0.34));
        const sx = s.x + parallaxX * s.depth;
        const sy = s.y + parallaxY * s.depth;

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        if (s.depth > 0.9) {
          // Soft halo
          ctx.beginPath();
          ctx.arc(sx, sy, s.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.16;
          ctx.fill();

          // Subtle 4-point cosmic star sparkle on brightest foreground stars
          if (s.sparkle && alpha > 0.72) {
            const len = s.r * 4.4;
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 0.7;
            ctx.globalAlpha = alpha * 0.45;
            ctx.beginPath();
            ctx.moveTo(sx - len, sy);
            ctx.lineTo(sx + len, sy);
            ctx.moveTo(sx, sy - len);
            ctx.lineTo(sx, sy + len);
            ctx.stroke();
          }

          if (pointer.active) {
            const dx = sx - pointer.x;
            const dy = sy - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 25600) {
              nearbyStars.push({ sx, sy, dist: Math.sqrt(distSq) });
            }
          }
        }
      }

      // Draw faint constellation threads near the user's cursor
      if (pointer.active && nearbyStars.length > 1) {
        for (let i = 0; i < nearbyStars.length; i++) {
          const a = nearbyStars[i];
          const cursorAlpha = (1 - a.dist / 160) * 0.25;
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = cursorAlpha;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();

          for (let j = i + 1; j < nearbyStars.length; j++) {
            const b = nearbyStars[j];
            const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (d < 120) {
              ctx.strokeStyle = '#A78BFA';
              ctx.globalAlpha = (1 - d / 120) * 0.22;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Spawn frequent, lively shooting stars (every ~1.1s–2.2s, up to 4 concurrent)
      if (!reducedMotion && now - lastMeteor > 1100 + Math.random() * 1100 && meteors.length < 4) {
        lastMeteor = now;
        meteors.push({
          x: Math.random() * width * 0.85,
          y: Math.random() * height * 0.45,
          vx: 11 + Math.random() * 7,
          vy: 4.5 + Math.random() * 3.5,
          len: 90 + Math.random() * 70,
          life: 1,
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.024;

        if (m.life <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.len / 11);
        const tailY = m.y - m.vy * (m.len / 11);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(248, 250, 252, ${m.life})`);
        grad.addColorStop(0.35, `rgba(56, 189, 248, ${m.life * 0.65})`);
        grad.addColorStop(0.7, `rgba(167, 139, 250, ${m.life * 0.3})`);
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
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
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dense, lively real-time starfield + meteors + cursor constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Faster drifting cosmic nebula clouds */}
      <div className="animate-orb-a absolute -left-32 top-12 h-[30rem] w-[30rem] rounded-full bg-blue-600/24 blur-[115px]" />
      <div className="animate-orb-b absolute -right-28 top-1/4 h-[34rem] w-[34rem] rounded-full bg-violet-600/24 blur-[125px]" />
      <div className="animate-orb-a absolute bottom-10 left-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-500/18 blur-[115px]" />
      <div className="animate-orb-b absolute -bottom-24 right-1/4 h-[26rem] w-[26rem] rounded-full bg-fuchsia-600/14 blur-[120px]" />

      {/* Cursor-following cosmic aurora */}
      <div
        ref={glowRef}
        className="hidden h-[560px] w-[560px] rounded-full bg-gradient-to-r from-sky-400/12 via-indigo-400/12 to-violet-400/12 blur-3xl transition-transform duration-200 ease-out md:block"
      />

      {/* Subtle architectural starlight grid */}
      <div className="bg-cosmic-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
    </div>
  );
}
