import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Headphones, ShieldCheck, Sparkles, Users } from 'lucide-react';
import ParticleBackground from '../effects/ParticleBackground';
import FireworksCanvas from '../effects/FireworksCanvas';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { assetUrl } from '../../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_ITEMS = [
  { icon: ShieldCheck, title: '100% Safe', sub: '& Certified' },
  { icon: Users, title: 'Family', sub: 'Collections' },
  { icon: Sparkles, title: 'Festive', sub: 'Traditions' },
  { icon: Headphones, title: 'Dedicated', sub: 'Support' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const brushRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const featureBarRef = useRef(null);
  const diyaGlowRef = useRef(null);

  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.05 },
          { scale: 1, duration: 1.5, ease: 'power2.out', clearProps: 'transform' }
        );

        gsap.to(bgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform' }
      ).fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.12,
          clearProps: 'transform',
        },
        '-=0.35'
      );

      if (brushRef.current) {
        const len = brushRef.current.getTotalLength();
        gsap.set(brushRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          brushRef.current,
          { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.35'
        );
      }

      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform' },
        '-=0.35'
      );

      if (buttonsRef.current && buttonsRef.current.children.length > 0) {
        tl.fromTo(
          buttonsRef.current.children,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            clearProps: 'transform',
          },
          '-=0.3'
        );
      }

      if (featureBarRef.current) {
        tl.fromTo(
          featureBarRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform' },
          '-=0.25'
        );
      }

      if (diyaGlowRef.current) {
        gsap.to(diyaGlowRef.current, {
          opacity: 0.55,
          scale: 1.08,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#081725] pt-28 pb-6 sm:pt-32 lg:pb-8"
    >
      {/* Full-Width Responsive Photorealistic Diwali Family Background */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={assetUrl('/images/hero-diwali-mobile.webp')} />
          <img
            src={assetUrl('/images/hero-diwali-family.webp')}
            alt="Indian family sitting on a terrace watching golden and crimson Diwali fireworks"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </picture>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081725]/92 via-[#081725]/58 to-transparent md:from-[#081725]/86 md:via-[#081725]/40 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#081725]/35 md:hidden"
        />
      </div>

      {/* Animated Upward-Launching Colourful Skyshots */}
      <FireworksCanvas />

      <ParticleBackground density="subtle" />

      <div
        ref={diyaGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-[12%] h-40 w-40 rounded-full bg-[#F59E42]/35 opacity-35 blur-[55px]"
      />

      {/* Main Left-Aligned Hero Content (aligned to global max-w-7xl grid) */}
      <div className="relative z-10 my-auto mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-[48%]">
          <div
            ref={eyebrowRef}
            className="mb-4 flex items-center gap-3"
          >
            <span aria-hidden="true" className="hidden h-px w-8 bg-[#FFD354]/60 sm:block" />
            <p className="text-[13px] font-medium tracking-[4px] text-white uppercase sm:text-[15px]">
              PREMIUM FIREWORKS COLLECTION
            </p>
            <span aria-hidden="true" className="hidden h-px w-8 bg-[#FFD354]/60 sm:block" />
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.65rem,5vw,5.25rem)] leading-[1.04] font-bold text-white">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block">
                Celebrate
              </span>
            </span>

            <span className="block overflow-hidden">
              <span ref={line2Ref} className="inline-flex items-center gap-3">
                <span>with a</span>
                <svg
                  viewBox="0 0 36 28"
                  fill="none"
                  aria-hidden="true"
                  className="mt-2 h-6 w-8 text-[#FFD354]"
                >
                  <path
                    d="M12 2L13.7 8.3L20 10L13.7 11.7L12 18L10.3 11.7L4 10L10.3 8.3L12 2Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M27 12L28 15.8L31.8 16.8L28 17.8L27 21.6L26 17.8L22.2 16.8L26 15.8L27 12Z"
                    stroke="currentColor"
                    strokeWidth="1.1"
                  />
                </svg>
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span ref={line3Ref} className="relative inline-block font-bold italic text-[#FFD354]">
                Burst of Joy
                <svg
                  viewBox="0 0 320 20"
                  fill="none"
                  aria-hidden="true"
                  className="mt-1 block w-full max-w-[340px]"
                >
                  <path
                    ref={brushRef}
                    d="M4 13C84 4 198 3 314 11"
                    stroke="#B90012"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p
            ref={descRef}
            className="mt-4 max-w-[530px] text-base leading-relaxed font-normal text-white/90 sm:text-lg"
          >
            A trusted destination for quality crackers for Diwali, New Year, weddings and all your special occasions.
          </p>

          <div
            ref={buttonsRef}
            className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
          >
            <Link
              to="/collection"
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#B90012] px-8 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(185,0,18,0.45)] transition hover:bg-[#96000F] sm:h-14 sm:text-base"
            >
              <span>Explore Celebrations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/safety"
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-white/65 bg-transparent px-8 text-sm font-semibold text-white transition hover:bg-white/15 sm:h-14 sm:text-base"
            >
              <ShieldCheck className="h-5 w-5 text-white" />
              <span>Safety Guidelines</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Floating Glass Feature Bar (aligned to max-w-7xl grid) */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:mt-6 lg:px-8">
        <div
          ref={featureBarRef}
          className="grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-[#0A1828]/80 px-5 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.55)] backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-white/10 sm:px-8"
        >
          {FEATURE_ITEMS.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3 sm:justify-center sm:px-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFD354]/30 bg-[#FFD354]/10 text-[#FFD354]">
                <Icon className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-white sm:text-sm">{title}</p>
                <p className="text-xs text-white/75">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
