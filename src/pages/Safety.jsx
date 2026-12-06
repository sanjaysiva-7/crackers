import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Droplets,
  Eye,
  Flame,
  HeartPulse,
  Leaf,
  PhoneCall,
  Scale,
  ShieldCheck,
  Shirt,
} from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import {
  EMERGENCY_CONTACTS,
  FIRST_AID_STEPS,
  LOCAL_REGULATIONS_NOTE,
  SAFETY_PILLARS,
} from '../data/safety';
import { usePageMeta } from '../hooks/usePageMeta';

const PILLAR_ICONS = {
  supervision: Eye,
  attire: Shirt,
  'fire-prep': Droplets,
  environment: Leaf,
};

export default function Safety() {
  usePageMeta({
    title: 'Safety Guidelines',
    description:
      'Essential fireworks safety guidelines: adult supervision, open-ground practices, fire preparedness, first-aid awareness, and local regulations.',
  });

  const [openGuide, setOpenGuide] = useState('first-aid');

  return (
    <PageTransition>
      {/* High-Contrast Readable Header (minimal decorative animation) */}
      <section className="bg-luxury-secondary pt-28 pb-14 sm:pt-34 sm:pb-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2448]/45 bg-[#FF2448]/12 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FFD700] uppercase">
            <ShieldCheck className="h-4 w-4 text-[#FF2448]" />
            Safety Awareness First
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.2rem,4.8vw,3.8rem)] font-bold text-white">
            Fireworks Safety Guidelines
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E4E4E7]/90 sm:text-lg">
            Clear, accessible safety practices for families, elders, and community organizers. Readability and calm preparedness come first—every joyful night starts with prevention.
          </p>
        </div>
      </section>

      {/* Core Safety Pillars Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Flame;
              const isCritical = pillar.level === 'Critical';
              return (
                <article
                  key={pillar.id}
                  className="rounded-3xl border border-white/15 bg-[#11111B] p-7 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isCritical
                            ? 'border-[#FF2448]/50 bg-[#FF2448]/15 text-[#FF2448]'
                            : 'border-[#FFD700]/45 bg-[#FF6B00]/15 text-[#FFD700]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                        {pillar.title}
                      </h2>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isCritical
                          ? 'bg-[#FF2448]/20 text-[#FF6B81]'
                          : 'bg-[#FFD700]/15 text-[#FFD700]'
                      }`}
                    >
                      {pillar.level}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-[#D4D4D8]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD700]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expandable First-Aid & Local Regulations */}
      <section className="bg-luxury-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
            Preparedness, First-Aid & Regulations
          </h2>

          {/* Expandable 1: First-Aid */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#11111B]">
            <button
              type="button"
              aria-expanded={openGuide === 'first-aid'}
              onClick={() => setOpenGuide(openGuide === 'first-aid' ? '' : 'first-aid')}
              className="flex w-full items-center justify-between gap-4 p-6 text-left"
            >
              <div className="flex items-center gap-3">
                <HeartPulse className="h-6 w-6 text-[#FF2448]" />
                <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white sm:text-xl">
                  First-Aid Awareness & Burn Response
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-[#FFD700] transition-transform ${
                  openGuide === 'first-aid' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGuide === 'first-aid' && (
              <div className="grid gap-4 border-t border-white/10 p-6 sm:grid-cols-3">
                {FIRST_AID_STEPS.map((step) => (
                  <div key={step.title} className="rounded-xl border border-white/10 bg-[#080810] p-4">
                    <h3 className="font-semibold text-[#FFD700]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">{step.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Expandable 2: Local Regulations */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#11111B]">
            <button
              type="button"
              aria-expanded={openGuide === 'regulations'}
              onClick={() => setOpenGuide(openGuide === 'regulations' ? '' : 'regulations')}
              className="flex w-full items-center justify-between gap-4 p-6 text-left"
            >
              <div className="flex items-center gap-3">
                <Scale className="h-6 w-6 text-[#FF6B00]" />
                <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white sm:text-xl">
                  Guidance to Follow Local Regulations (India)
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-[#FFD700] transition-transform ${
                  openGuide === 'regulations' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openGuide === 'regulations' && (
              <div className="border-t border-white/10 p-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                <p>{LOCAL_REGULATIONS_NOTE}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* High-Contrast Emergency Helplines */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#FF2448]/40 bg-gradient-to-br from-[#1B1018] via-[#11111B] to-[#0D0D16] p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-[#FF2448]" />
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                Emergency Helplines (India)
              </h2>
            </div>
            <p className="mt-2 text-sm text-[#D4D4D8]">
              Keep local emergency contacts and your nearest hospital route saved before any celebration begins.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {EMERGENCY_CONTACTS.map((ec) => (
                <div
                  key={ec.number}
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-[#080810] px-5 py-4"
                >
                  <div>
                    <p className="text-xs text-[#A1A1AA]">{ec.label}</p>
                    <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#FFD700]">
                      {ec.number}
                    </p>
                  </div>
                  <PhoneCall className="h-5 w-5 text-[#FF6B00]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

