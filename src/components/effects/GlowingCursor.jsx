import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle warm-gold radial cursor glow on desktop fine-pointer devices.
 */
export default function GlowingCursor() {
  const glowRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  useEffect(() => {
    if (shouldReduceEffects) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = glowRef.current;
    if (!el) return;

    let mouseX = -400;
    let mouseY = -400;
    let curX = -400;
    let curY = -400;
    let frameId = null;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.14;
      curY += (mouseY - curY) * 0.14;
      el.style.transform = `translate3d(${curX - 180}px, ${curY - 180}px, 0)`;
      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    frameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [shouldReduceEffects]);

  if (shouldReduceEffects) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[360px] w-[360px] rounded-full opacity-45 md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(255,107,0,0.13) 0%, rgba(255,215,0,0.06) 38%, rgba(8,8,16,0) 70%)',
        willChange: 'transform',
      }}
    />
  );
}

