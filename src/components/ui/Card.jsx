import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Glassmorphism luxury card with optional 3D perspective tilt on hover.
 */
export default function Card({ children, className = '', tilt = false, glow = true, ...props }) {
  const cardRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!tilt || shouldReduceEffects || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 8;
    const rotX = (0.5 - py) * 8;
    cardRef.current.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
  };

  const handleMouseLeave = () => {
    if (!tilt || !cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${glow ? 'glow-border-card' : 'glass-card rounded-2xl'} transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

