import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const BURST_PALETTES = [
  ['#FFF0B8', '#F7C948', '#FF7A18'], // Champagne Gold & Amber
  ['#F43F5E', '#FF7A18', '#F7C948'], // Velvet Ruby & Gold
  ['#38BDF8', '#A78BFA', '#FFF0B8'], // Sapphire, Violet & Pearl
  ['#34D399', '#F7C948', '#38BDF8'], // Emerald, Gold & Sky
  ['#FB7185', '#FBBF24', '#FFF5CC'], // Rose Gold & Amber
];

/**
 * Pure Dark Starry Sky + Live Upward-Launching Colourful Fireworks Canvas.
 * Renders subtle twinkling night stars and rockets launching from the bottom edge
 * upward into multi-layered colourful firework bursts.
 */
export default function FireworksCanvas({ withStars = false, className = '' }) {
  const canvasRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let isVisible = true;

    const isMobile = window.innerWidth < 768;
    const maxRockets = isMobile ? 2 : 4;
    const sparksPerBurst = isMobile ? 46 : 82;
    const launchIntervalMs = isMobile ? 1400 : 920;

    const stars = [];
    const rockets = [];
    const sparks = [];
    const halos = [];
    let lastLaunch = 0;

    const buildStars = () => {
      stars.length = 0;
      if (!withStars) return;
      const starCount = isMobile ? 65 : 135;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.85,
          r: 0.5 + Math.random() * 1.35,
          baseAlpha: 0.18 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.025,
          tint: i % 7 === 0 ? '#F7C948' : i % 11 === 0 ? '#BAE6FD' : '#FFFFFF',
        });
      }
    };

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
      buildStars();
    };

    const spawnRocket = (customTargetX, customTargetY) => {
      if (rockets.length >= maxRockets || shouldReduceEffects) return;
      const palette = BURST_PALETTES[Math.floor(Math.random() * BURST_PALETTES.length)];
      // Frame the centered Hero by launching rockets across both left and right skies
      const onLeft = Math.random() > 0.5;
      const defaultX = isMobile
        ? width * (0.15 + Math.random() * 0.7)
        : onLeft
        ? width * (0.08 + Math.random() * 0.24)
        : width * (0.68 + Math.random() * 0.24);
      const targetX = customTargetX ?? defaultX;
      const targetY = customTargetY ?? height * (0.14 + Math.random() * 0.34);
      const startX = targetX + (Math.random() - 0.5) * 110;
      const startY = height + 14;

      const travelY = startY - targetY;
      const speed = 7.6 + Math.random() * 2.4;
      const frames = travelY / speed;

      rockets.push({
        x: startX,
        y: startY,
        vx: (targetX - startX) / frames,
        vy: -speed,
        targetY,
        color: palette[1],
        palette,
        trail: [],
      });
    };

    const explodeRocket = (rocket) => {
      halos.push({
        x: rocket.x,
        y: rocket.y,
        r: isMobile ? 80 : 130,
        color: rocket.palette[1],
        alpha: 0.25,
      });

      const count = sparksPerBurst;
      const isDoubleRing = Math.random() > 0.55;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = isDoubleRing
          ? (i % 2 === 0 ? 3.7 : 2.1) + Math.random() * 0.65
          : 1.5 + Math.random() * 4.2;
        const color = rocket.palette[i % rocket.palette.length];
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          px: rocket.x,
          py: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.98,
          decay: 0.0095 + Math.random() * 0.0085,
          size: 1.6 + Math.random() * 1.9,
          color,
        });
      }
    };

    resize();

    // If reduced motion is active, render static starry sky only and exit
    if (shouldReduceEffects) {
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        ctx.globalAlpha = st.baseAlpha;
        ctx.fillStyle = st.tint;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      window.addEventListener('resize', resize, { passive: true });
      return () => window.removeEventListener('resize', resize);
    }

    spawnRocket(width * (isMobile ? 0.65 : 0.8), height * 0.26);
    if (!isMobile) {
      setTimeout(() => spawnRocket(width * 0.2, height * 0.24), 340);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let lastTime = performance.now();

    const frame = (now) => {
      animId = requestAnimationFrame(frame);
      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 16.67, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Draw gentle twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.phase += st.speed * dt;
        ctx.globalAlpha = st.baseAlpha * (0.65 + 0.35 * Math.sin(st.phase));
        ctx.fillStyle = st.tint;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'lighter';

      if (now - lastLaunch > launchIntervalMs) {
        spawnRocket();
        lastLaunch = now;
      }

      for (let i = halos.length - 1; i >= 0; i--) {
        const h = halos[i];
        h.alpha -= 0.008 * dt;
        if (h.alpha <= 0.01) {
          halos.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r);
        grad.addColorStop(0, h.color);
        grad.addColorStop(1, 'rgba(6,6,12,0)');
        ctx.globalAlpha = h.alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 14) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy *= Math.pow(0.992, dt);

        for (let t = 0; t < r.trail.length - 1; t++) {
          const p1 = r.trail[t];
          const p2 = r.trail[t + 1];
          const ratio = (t + 1) / r.trail.length;
          ctx.globalAlpha = ratio * 0.82;
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 1.2 + ratio * 2.0;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        ctx.globalAlpha = 0.96;
        ctx.fillStyle = '#FFF8DC';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.4) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= Math.pow(0.968, dt);
        s.vy = s.vy * Math.pow(0.968, dt) + 0.044 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.alpha -= s.decay * dt;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = Math.max(0, s.alpha * 0.72);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(frame);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [shouldReduceEffects, withStars]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[5] h-full w-full ${className}`}
    />
  );
}
