import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ScrollReveal from '../effects/ScrollReveal';
import OptimizedImage from '../ui/OptimizedImage';
import { BUSINESS_CONFIG } from '../../config/business';

export default function BrandIntro() {
  const pillars = [
    {
      num: '01',
      title: 'Heritage Curation',
      text: 'Festive visual categories presented with modern clarity and calm warmth.',
    },
    {
      num: '02',
      title: 'Safety-First Ethos',
      text: 'Practical guidance on open-ground clearance, cotton attire, and adult supervision.',
    },
    {
      num: '03',
      title: 'Warm Hospitality',
      text: 'Transparent informational support tailored to families and community celebrations.',
    },
  ];

  return (
    <section id="brand-intro" className="bg-luxury-primary relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Split Left: Visual with Overlapping Glass Badge */}
          <ScrollReveal className="relative lg:col-span-6">
            <div className="glow-border-card group overflow-hidden rounded-3xl p-2.5">
              <OptimizedImage
                src="/images/courtyard-arch.webp"
                alt="Warm golden courtyard fountains illuminating heritage stone pavers"
                wrapperClassName="aspect-[4/3] rounded-2xl"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="glass-card relative z-10 mx-3 -mt-6 rounded-2xl p-4 sm:-mt-12 sm:mr-6 sm:ml-auto sm:max-w-xs sm:p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#F7C948] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7A18]" />
                <span>Informational House</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                Celebrating light, community warmth, and responsible Indian traditions since {BUSINESS_CONFIG.establishedYear} (Placeholder).
              </p>
            </div>
          </ScrollReveal>

          {/* Split Right: Brand Story */}
          <ScrollReveal className="space-y-6 lg:col-span-6" delay={0.1}>
            <span className="inline-block text-[11px] font-semibold tracking-[0.24em] text-[#FF7A18] uppercase">
              Our Heritage & Ethos
            </span>

            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.8rem,3.4vw,2.85rem)] leading-[1.16] font-bold text-white">
              Crafting Memorable Nights Built on{' '}
              <span className="text-gold-gradient">Care & Tradition</span>
            </h2>

            <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              At {BUSINESS_CONFIG.brandName}, every festival deserves thoughtful preparation, refined visual beauty, and deep respect for neighbourhood well-being. Explore time-honoured festive styles in an unhurried, transparent space.
            </p>

            <div className="space-y-3 pt-2">
              {pillars.map((item) => (
                <div
                  key={item.num}
                  className="glass-card flex items-start gap-4 rounded-2xl p-4 transition hover:border-[#F7C948]/30"
                >
                  <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-wider text-[#F7C948]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F7C948] transition hover:text-[#FF7A18]"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
