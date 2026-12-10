import { useEffect, useRef } from 'react';

export default function HeroCanvas({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.8 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener('resize', resize);
    const parentEl = canvas.parentElement;
    parentEl?.addEventListener('mousemove', onMouseMove, { passive: true });
    parentEl?.addEventListener('mouseleave', onMouseLeave);

    let t = 0;
    const render = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const wave1Color = isDark ? 'rgba(20, 184, 166, 0.14)' : 'rgba(15, 118, 110, 0.11)';
      const wave2Color = isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(2, 132, 199, 0.08)';
      const dotColor = isDark ? 'rgba(45, 212, 191, 0.35)' : 'rgba(15, 118, 110, 0.28)';
      const lineColor = isDark ? 'rgba(45, 212, 191, 0.12)' : 'rgba(15, 118, 110, 0.09)';

      // Flowing silk-like waves (inspired by fluid fabric motion)
      const drawWave = (amp, freq, speed, yOffset, color) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 18) {
          const y =
            yOffset +
            Math.sin(x * freq + t * speed) * amp +
            Math.cos(x * (freq * 0.6) - t * (speed * 0.7)) * (amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };

      drawWave(26, 0.0045, 1.1, height * 0.78, wave1Color);
      drawWave(20, 0.006, 0.85, height * 0.84, wave2Color);

      // Gentle floating particles + mouse repulsion/connection
      const coords = particles.map((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * width;
        const py = p.y * height + Math.sin(t + p.phase) * 6;
        return { px, py, r: p.r };
      });

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].px - coords[j].px;
          const dy = coords[i].py - coords[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(coords[i].px, coords[i].py);
            ctx.lineTo(coords[j].px, coords[j].py);
            ctx.stroke();
          }
        }
        const mdx = coords[i].px - mouse.x;
        const mdy = coords[i].py - mouse.y;
        if (Math.hypot(mdx, mdy) < 160) {
          ctx.beginPath();
          ctx.moveTo(coords[i].px, coords[i].py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = dotColor;
      for (const c of coords) {
        ctx.beginPath();
        ctx.arc(c.px, c.py, c.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      parentEl?.removeEventListener('mousemove', onMouseMove);
      parentEl?.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
