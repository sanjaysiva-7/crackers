import { useEffect, useState } from 'react';

/**
 * Detects user reduced-motion preference and low-power device hints
 * to keep animations smooth and respectful across all hardware.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);

    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    if (cores <= 2 || mem <= 2) {
      setIsLowPower(true);
    }

    return () => mq.removeEventListener('change', onChange);
  }, []);

  return { prefersReducedMotion: reduced, isLowPower, shouldReduceEffects: reduced || isLowPower };
}

