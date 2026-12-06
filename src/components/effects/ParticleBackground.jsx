import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const COLORS = ['#FFD700', '#FF6B00', '#FF2448', '#FFE89E'];

/**
 * High-performance canvas particle field for golden festive embers.
 * Automatically adapts density for mobile and disables animation under reduced motion.
 */
export default function ParticleBackground({ density = 'normal', className = '' }) {
  const canvasRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  useEffect(() => {
    if (shouldReduceEffects) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;

    const isMobile = window.innerWidth < 768;
    const baseCount = density === 'subtle' ? 22 : density === 'rich' ? 54 : 36;
    const count = isMobile ? Math.max(12, Math.floor(baseCount * 0.45)) : baseCount;

    const particles = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      r: 0.9 + Math.random() * 2.1,
      vy: -(0.18 + Math.random() * 0.48),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.2 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    resize();
    for (let i = 0; i < count; i++) particles.push(spawn(true));

    let lastTime = performance.now();
    const render = (now) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.02 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.14) * dt;
        p.y += p.vy * dt;

        if (p.y < -12 || p.x < -12 || p.x > width + 12) {
          particles[i] = spawn(false);
          continue;
        }

        const flicker = 0.72 + Math.sin(p.phase * 1.6) * 0.28;
        ctx.globalAlpha = Math.max(0.08, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [density, shouldReduceEffects]);

  if (shouldReduceEffects) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

