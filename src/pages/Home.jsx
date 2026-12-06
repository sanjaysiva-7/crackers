import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, ShieldAlert, Sparkles } from 'lucide-react';
import Hero from '../components/home/Hero';
import FestiveMarquee from '../components/home/FestiveMarquee';
import BrandIntro from '../components/home/BrandIntro';
import Showcase from '../components/home/Showcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import ParticleBackground from '../components/effects/ParticleBackground';
import ScrollReveal from '../components/effects/ScrollReveal';
import PageTransition from '../components/effects/PageTransition';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { FAQS } from '../data/faqs';
import { BUSINESS_CONFIG } from '../config/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

export default function Home() {
  usePageMeta({
    title: 'Celebrate with a Burst of Joy',
    description:
      'NS Crackers — A trusted destination for quality crackers for Diwali, New Year, weddings and all your special occasions.',
  });

  const previewFaqs = FAQS.slice(0, 4);

  return (
    <PageTransition>
      <Hero />

      <FestiveMarquee />

      <BrandIntro />

      <Showcase />

      <WhyChooseUs />

      {/* Festive Celebration Banner */}
      <section className="relative overflow-hidden border-y border-[#FFD354]/15 py-24 sm:py-32">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/fountains-wide.webp')}
            alt="Twin golden courtyard fountains spraying warm sparks at night"
            loading="lazy"
            className="h-full w-full object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#081725] via-[#081725]/65 to-[#081725]"
          />
        </div>
        <ParticleBackground density="subtle" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <ScrollReveal className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD354]/35 bg-[#081725]/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#FFD354] uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E42]" />
              Seasonal Celebrations
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.06] font-bold text-white">
              Make Every Moment{' '}
              <span className="italic text-[#FFD354]">Shine</span>
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#E4E4E7] sm:text-lg">
              From Diwali courtyards to New Year countdowns and milestone weddings, explore thoughtful guides for every festive tradition.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-3">
              <Button to="/celebrations" variant="primary" size="lg">
                Explore Celebrations
              </Button>
              <Button to="/gallery" variant="secondary" size="lg">
                View Festive Gallery
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Safety Awareness Highlight */}
      <section className="bg-luxury-secondary relative py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glow-border-card relative overflow-hidden rounded-3xl p-7 sm:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#B90012]/20 blur-[90px]"
              />
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#FFD354] uppercase">
                    <ShieldAlert className="h-4 w-4 text-[#B90012]" />
                    <span>Safety Awareness</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                    Joy Begins With{' '}
                    <span className="italic text-[#FFD354]">Safe Practices</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    Always celebrate in open grounds, wear fitted cotton attire, maintain adult supervision, and honour local municipal timings.
                  </p>
                </div>

                <Button to="/safety" variant="secondary" size="lg" className="shrink-0">
                  Read Safety Guide
                </Button>
              </div>

              <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                {[
                  { num: '01', label: 'Open Outdoor Grounds', desc: 'Clear of overhead cables & dry foliage' },
                  { num: '02', label: 'Adult Supervision', desc: 'Continuous oversight for every sparkler' },
                  { num: '03', label: 'Water & Sand Ready', desc: 'Soak all spent casings thoroughly' },
                ].map((tip) => (
                  <div key={tip.num} className="glass-card rounded-2xl px-4 py-3.5">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-[#FFD354]">
                      {tip.num}
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-white">{tip.label}</p>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Testimonials />

      {/* FAQ Preview & Store Contact Strip */}
      <section className="bg-luxury-secondary relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="space-y-6 lg:col-span-7">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#F59E42] uppercase">
                  Quick Answers
                </span>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
                  Frequently Asked <span className="italic text-[#FFD354]">Questions</span>
                </h2>
              </div>
              <Accordion items={previewFaqs} defaultOpenId="faq-1" />
              <div>
                <Link
                  to="/faq"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FFD354] hover:text-[#F59E42]"
                >
                  <span>Browse All FAQs</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-5">
              <div className="glow-border-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FFD354]/14 blur-[90px]"
                />
                <div className="space-y-5">
                  <span className="text-[11px] font-semibold tracking-[0.24em] text-[#F59E42] uppercase">
                    Visit or Connect
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                    Shop Information &{' '}
                    <span className="italic text-[#FFD354]">General Enquiries</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D4D4D8]">
                    Have questions about our seasonal hours, location, or responsible celebration guidelines? Reach out through our informational enquiry desk.
                  </p>

                  <div className="space-y-3 border-t border-white/10 pt-5 text-sm text-white/85">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E42]" />
                      <span>
                        {BUSINESS_CONFIG.contact.addressLine1}, {BUSINESS_CONFIG.contact.addressLine2}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[#FFD354]" />
                      <span>{BUSINESS_CONFIG.contact.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <Button to="/contact" variant="primary" className="w-full">
                    Open Contact & Enquiry Page
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
