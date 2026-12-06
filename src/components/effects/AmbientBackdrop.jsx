import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SPARK_COLORS = ['#F7C948', '#FF7A18', '#F43F5E', '#FFF0B8'];

/**
 * Cracker & Fireworks-themed dark-luxury background:
 * - Deep midnight sky with warm ember & ruby glows
 * - Subtle corner chrysanthemum firework burst filigree
 * - Gentle rising cracker sparks & distant soft bursts across all pages
 */
export default function AmbientBackdrop() {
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
    const sparkCount = isMobile ? 22 : 42;
    const sparks = [];
    const miniBursts = [];
    let lastBurst = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnSpark = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.28 + Math.random() * 0.55),
      r: 0.9 + Math.random() * 1.6,
      alpha: 0.18 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    });

    const spawnMiniBurst = () => {
      // Position distant subtle bursts near left/right margins so center content stays clean
      const onLeft = Math.random() > 0.5;
      const cx = onLeft ? width * (0.06 + Math.random() * 0.16) : width * (0.78 + Math.random() * 0.16);
      const cy = height * (0.15 + Math.random() * 0.55);
      const rays = isMobile ? 14 : 22;
      const color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];

      for (let i = 0; i < rays; i++) {
        const ang = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.15;
        const spd = 0.7 + Math.random() * 1.4;
        miniBursts.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          alpha: 0.36,
          decay: 0.0065 + Math.random() * 0.004,
          color,
        });
      }
    };

    resize();
    for (let i = 0; i < sparkCount; i++) sparks.push(spawnSpark(true));

    let lastTime = performance.now();

    const frame = (now) => {
      animId = requestAnimationFrame(frame);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 16.67, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (now - lastBurst > (isMobile ? 3200 : 2200)) {
        spawnMiniBurst();
        lastBurst = now;
      }

      // Rising cracker embers
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.phase += 0.025 * dt;
        s.x += (s.vx + Math.sin(s.phase) * 0.12) * dt;
        s.y += s.vy * dt;

        if (s.y < -10) {
          sparks[i] = spawnSpark(false);
          continue;
        }

        ctx.globalAlpha = s.alpha * (0.65 + 0.35 * Math.sin(s.phase * 1.5));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle distant firework bursts along side margins
      for (let i = miniBursts.length - 1; i >= 0; i--) {
        const b = miniBursts[i];
        b.px = b.x;
        b.py = b.y;
        b.vx *= Math.pow(0.97, dt);
        b.vy = b.vy * Math.pow(0.97, dt) + 0.018 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.alpha -= b.decay * dt;

        if (b.alpha <= 0.01) {
          miniBursts.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, b.alpha);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(b.px, b.py);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(frame);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceEffects]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#081725] select-none"
    >
      {/* Warm Firework Sky Glows */}
      <div
        className="absolute -top-28 right-[6%] h-[500px] w-[500px] rounded-full opacity-25 blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(247,201,72,0.42) 0%, rgba(255,122,24,0.2) 48%, transparent 74%)',
        }}
      />
      <div
        className="absolute top-[38%] -left-32 h-[520px] w-[520px] rounded-full opacity-22 blur-[155px]"
        style={{
          background:
            'radial-gradient(circle, rgba(244,63,94,0.4) 0%, rgba(255,122,24,0.16) 50%, transparent 75%)',
        }}
      />

      {/* Subtle Corner Chrysanthemum Firework Burst Filigree */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -top-20 -right-20 h-[420px] w-[420px] opacity-[0.14]"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = i * 15;
          const len = i % 2 === 0 ? 175 : 125;
          return (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <line
                x1="200"
                y1="200"
                x2="200"
                y2={200 - len}
                stroke={i % 3 === 0 ? '#F43F5E' : '#F7C948'}
                strokeWidth={i % 2 === 0 ? '1.1' : '0.8'}
                strokeDasharray="4 6"
              />
              <circle
                cx="200"
                cy={200 - len}
                r={i % 2 === 0 ? '2.4' : '1.6'}
                fill={i % 2 === 0 ? '#FFF0B8' : '#FF7A18'}
              />
            </g>
          );
        })}
      </svg>

      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -bottom-24 -left-24 h-[380px] w-[380px] opacity-[0.12]"
      >
        {Array.from({ length: 20 }).map((_, i) => {
          const deg = i * 18;
          const len = i % 2 === 0 ? 165 : 115;
          return (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <line
                x1="200"
                y1="200"
                x2="200"
                y2={200 - len}
                stroke={i % 2 === 0 ? '#FF7A18' : '#F7C948'}
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              <circle cx="200" cy={200 - len} r="2" fill="#F7C948" />
            </g>
          );
        })}
      </svg>

      {/* Live Rising Cracker Sparks & Distant Side Bursts */}
      {!shouldReduceEffects && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
