import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Eye, Heart, ShieldCheck } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ScrollReveal from '../components/effects/ScrollReveal';
import ParticleBackground from '../components/effects/ParticleBackground';
import Card from '../components/ui/Card';
import OptimizedImage from '../components/ui/OptimizedImage';
import {
  CORE_VALUES,
  JOURNEY_MILESTONES,
  PLACEHOLDER_STATS,
  TEAM_MEMBERS,
} from '../data/about';
import { BUSINESS_CONFIG } from '../config/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elRef = useRef(null);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: elRef.current,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => setCount(Math.round(obj.val)),
      });
    }, elRef);

    return () => ctx.revert();
  }, [target, prefersReducedMotion]);

  return (
    <span ref={elRef} className="font-[family-name:var(--font-heading)] text-4xl font-bold text-gold-gradient sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  usePageMeta({
    title: 'About Us',
    description: `Learn about the heritage, values, safety ethos, and journey of ${BUSINESS_CONFIG.brandName}.`,
  });

  return (
    <PageTransition>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-34 sm:pb-24">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/lanterns-wide.webp')}
            alt="Warm evening sky lanterns symbolizing festive unity"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080810] via-[#080810]/75 to-[#080810]" />
        </div>
        <ParticleBackground density="subtle" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#FF6B00] uppercase">
            Our Story & Ethos
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.05] font-bold text-white">
            More Than a{' '}
            <span className="font-editorial text-festive-gradient text-[1.12em] font-semibold italic">
              Celebration
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            For families across India, festive light carries memory, gratitude, and togetherness. {BUSINESS_CONFIG.brandName} exists to share that tradition responsibly.
          </p>
        </div>
      </section>

      {/* Two-Column Our Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal className="lg:col-span-6">
              <div className="glow-border-card overflow-hidden rounded-3xl p-2">
                <OptimizedImage
                  src="/images/courtyard-arch.webp"
                  alt="Traditional festive Indian stone courtyard illumination"
                  wrapperClassName="aspect-[16/11] rounded-2xl"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="space-y-5 lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#FFD700] uppercase">
                Our Story (Configurable History)
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
                Stewardship Over Spectacle
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Placeholder Narrative: Founded in {BUSINESS_CONFIG.establishedYear}, our store grew from a neighbourhood festive counter into a trusted informational destination where families ask candid questions about open-ground clearance, age-appropriate sparklers, and calm celebration planning.
              </p>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Rather than overwhelming visitors with clutter, we organize everything around clarity—helping every household honour cultural warmth while placing safety and community mindfulness first.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Animated Vertical Timeline */}
      <section className="bg-luxury-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <ScrollReveal className="mb-14 space-y-3 text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
              Milestones
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Our <span className="text-gold-gradient">Journey</span>
            </h2>
          </ScrollReveal>

          <div className="relative space-y-8 border-l border-[#FF6B00]/35 pl-7 sm:pl-10">
            {JOURNEY_MILESTONES.map((m) => (
              <ScrollReveal key={m.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[35px] flex h-4 w-4 items-center justify-center rounded-full border border-[#FFD700] bg-[#080810] shadow-[0_0_12px_rgba(255,215,0,0.65)] sm:-left-[47px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
                </span>
                <div className="glow-border-card rounded-2xl p-6">
                  <span className="text-xs font-semibold tracking-wider text-[#FFD700] uppercase">
                    {m.year}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{m.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal stagger={0.1} className="grid gap-6 md:grid-cols-2">
            <Card className="p-8 sm:p-10">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FFD700]">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                To guide families and event organizers with accurate, approachable information on festive fireworks categories, safe handling practices, and compliance with regional Indian celebrations.
              </p>
            </Card>

            <Card className="p-8 sm:p-10">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF2448]/40 bg-[#FF2448]/15 text-[#FF2448]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                A festive culture where timeless light traditions thrive harmoniously alongside environmental mindfulness, quiet-hour respect, and zero preventable accidents.
              </p>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-luxury-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-12 text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
              What We Stand For
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              Our Core Values
            </h2>
          </ScrollReveal>

          <ScrollReveal stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <Card key={val.title} className="p-6">
                <Heart className="mb-3 h-5 w-5 text-[#FF6B00]" />
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{val.detail}</p>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Statistics Section (Placeholder Verified Counters) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glow-border-card rounded-3xl p-8 sm:p-12">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-white">
                At a Glance
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                <ShieldCheck className="h-4 w-4 text-[#FFD700]" />
                Configurable Placeholder Metrics — No Invented Claims
              </span>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PLACEHOLDER_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <p className="text-sm text-[#A1A1AA]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-luxury-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-12 text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
              Leadership (Placeholder Profiles)
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
              People Behind the Glow
            </h2>
          </ScrollReveal>

          <ScrollReveal stagger={0.08} className="grid gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <Card key={member.name} className="p-7 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#FFD700]/45 bg-gradient-to-br from-[#FF6B00]/30 via-[#11111B] to-[#FF2448]/25 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#FFD700] shadow-[0_0_24px_rgba(255,107,0,0.25)]">
                  {member.initials}
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#FF6B00]">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{member.bio}</p>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

