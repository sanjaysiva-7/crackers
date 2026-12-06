import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Menu, Phone, Search, X } from 'lucide-react';
import { BUSINESS_CONFIG, NAV_LINKS } from '../../config/business';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function FireworksLogoMark() {
  return (
    <svg viewBox="0 0 44 44" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = i * 22.5;
        const isMajor = i % 2 === 0;
        const inner = isMajor ? 5 : 9;
        const outer = isMajor ? 18 : 14.5;
        return (
          <g key={angle} transform={`rotate(${angle} 22 22)`}>
            <line
              x1="22"
              y1={22 - inner}
              x2="22"
              y2={22 - outer}
              stroke={i % 3 === 0 ? '#FFD354' : '#B90012'}
              strokeWidth={isMajor ? '1.6' : '1.15'}
              strokeLinecap="round"
            />
            <circle
              cx="22"
              cy={22 - outer - 1.2}
              r={isMajor ? '1.3' : '0.9'}
              fill={isMajor ? '#FFD354' : '#F59E42'}
            />
          </g>
        );
      })}
      <circle cx="22" cy="22" r="2.2" fill="#FFD354" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef(null);
  const location = useLocation();
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (prefersReducedMotion || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform' }
      );
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.5, delay: 0.1, ease: 'power2.out', clearProps: 'transform' }
        );
      }
      if (linksRef.current && linksRef.current.children.length > 0) {
        gsap.fromTo(
          linksRef.current.children,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            delay: 0.14,
            ease: 'power2.out',
            clearProps: 'transform',
          }
        );
      }
    }, headerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 right-0 left-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled
              ? 'border border-[#FFD354]/35 bg-[#081725]/92 shadow-[inset_0_1px_0_rgba(255,211,84,0.18),0_14px_38px_rgba(0,0,0,0.6)] backdrop-blur-xl'
              : 'border border-[#FFD354]/24 bg-[#081725]/60 shadow-[inset_0_1px_0_rgba(255,211,84,0.14)] backdrop-blur-lg'
          }`}
        >
          {/* Left: Firework Emblem + NS Crackers */}
          <Link
            ref={logoRef}
            to="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <FireworksLogoMark />
            <div className="flex flex-col leading-[1.08]">
              <span className="font-[family-name:var(--font-heading)] text-base font-bold tracking-tight text-white sm:text-lg">
                NS{' '}
                <span className="text-[#FFD354]">Crackers</span>
              </span>
              <span className="hidden text-[10px] tracking-[0.2em] text-white/65 uppercase sm:block">
                Festive Collection
              </span>
            </div>
          </Link>

          {/* Centre: Links with Animated Gold-Crimson Underline */}
          <ul ref={linksRef} className="hidden items-center gap-1 lg:flex xl:gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `group relative inline-flex items-center px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive ? 'text-[#FFD354]' : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute right-3.5 bottom-1 left-3.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#FFD354] via-[#F59E42] to-[#B90012] transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: Search + Get in Touch + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/faq"
              aria-label="Search FAQs"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#FFD354]/60 hover:text-[#FFD354] sm:inline-flex"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="hidden h-9 items-center gap-2 rounded-full border border-[#FFD354]/35 bg-[#B90012] px-5 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(185,0,18,0.4)] transition hover:bg-[#96000F] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Get in Touch</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFD354]/25 bg-white/5 text-white transition hover:border-[#FFD354] hover:text-[#FFD354] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col justify-between overflow-y-auto bg-[#081725]/98 px-6 pt-5 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-2xl lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <FireworksLogoMark />
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                {BUSINESS_CONFIG.brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto py-6">
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 font-[family-name:var(--font-heading)] text-2xl font-bold transition ${
                        isActive
                          ? 'bg-[#B90012] text-white'
                          : 'text-white/85 hover:bg-white/8 hover:text-[#FFD354]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            to="/contact"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B90012] px-6 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-white" />
            <span>Get in Touch</span>
          </Link>
        </div>
      )}
    </>
  );
}
