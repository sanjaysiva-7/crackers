import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className = '',
  ...props
}) {
  const btnRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!magnetic || shouldReduceEffects || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
    btnRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const variants = {
    primary:
      'bg-gradient-to-r from-[#FF7A18] via-[#FF542E] to-[#F43F5E] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_28px_rgba(255,122,24,0.34)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_12px_34px_rgba(247,201,72,0.42)] border border-[#F7C948]/40',
    secondary:
      'bg-[#131120]/85 text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-[#F7C948]/65 hover:bg-[#1B182D] backdrop-blur-md',
    ghost:
      'bg-transparent text-[#F7C948] hover:bg-white/5 border border-transparent hover:border-[#F7C948]/30',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 cursor-pointer will-change-transform ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link
        ref={btnRef}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}

