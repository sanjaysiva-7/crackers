import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger container with automatic cleanup and reduced-motion fallback.
 */
export default function ScrollReveal({
  children,
  className = '',
  y = 28,
  delay = 0,
  duration = 0.75,
  stagger = 0,
}) {
  const ref = useRef(null);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const targets = stagger > 0 && el.children.length > 0 ? el.children : el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [y, delay, duration, stagger, prefersReducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

