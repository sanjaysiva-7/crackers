import { ShieldCheck, Sparkles } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ScrollReveal from '../components/effects/ScrollReveal';
import ParticleBackground from '../components/effects/ParticleBackground';
import OptimizedImage from '../components/ui/OptimizedImage';
import Button from '../components/ui/Button';
import { CELEBRATIONS } from '../data/celebrations';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

export default function Celebrations() {
  usePageMeta({
    title: 'Celebrations',
    description:
      'Explore cultural significance and responsible celebration tips for Diwali, New Year, Indian weddings, and community festivals.',
  });

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-34 sm:pb-20">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/community-gathering.webp')}
            alt="Evening community celebration beneath warm glowing sky lanterns"
            className="h-full w-full object-cover opacity-38"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080810] via-[#080810]/75 to-[#080810]" />
        </div>
        <ParticleBackground density="normal" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/30 bg-[#11111B]/75 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FFD700] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
            Indian Occasions & Milestones
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.3rem,5vw,4.3rem)] font-bold text-white">
            Moments Worth{' '}
            <span className="font-editorial text-festive-gradient text-[1.12em] font-semibold italic">
              Illuminating
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Every festival carries its own rhythm, heritage, and etiquette. Explore our occasion-by-occasion guide to celebrating with joy and responsibility.
          </p>
        </div>
      </section>

      {/* Alternating Celebration Sections */}
      <section className="space-y-20 pb-24 sm:space-y-28">
        {CELEBRATIONS.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div key={item.id} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <ScrollReveal
                  className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
                >
                  <div className="glow-border-card group overflow-hidden rounded-3xl p-2">
                    <OptimizedImage
                      src={item.image}
                      alt={item.title}
                      wrapperClassName="aspect-[16/10] rounded-2xl"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal
                  delay={0.08}
                  className={`space-y-5 lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}
                >
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
                    {item.eyebrow}
                  </span>
                  <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {item.description}
                  </p>

                  <div className="glass-card space-y-3 rounded-2xl p-5">
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#FFD700] uppercase">
                        Cultural Significance
                      </h3>
                      <p className="mt-1 text-sm text-white/85">{item.significance}</p>
                    </div>
                    <div className="border-t border-white/10 pt-3">
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#FF6B00] uppercase">
                        <ShieldCheck className="h-4 w-4" />
                        Responsible Celebration Note
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{item.responsibleNote}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          );
        })}

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="glow-border-card rounded-3xl p-8 sm:p-10">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
              Planning a Family or Community Gathering?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#A1A1AA] sm:text-base">
              Review our dedicated Safety Guidelines before finalizing outdoor space or celebration timings.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button to="/safety" variant="primary">
                View Safety Guidelines
              </Button>
              <Button to="/contact" variant="secondary">
                General Enquiries
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

