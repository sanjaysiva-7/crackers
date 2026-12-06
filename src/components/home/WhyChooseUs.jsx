import {
  Compass,
  Flame,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../../data/collections';
import ScrollReveal from '../effects/ScrollReveal';
import Card from '../ui/Card';

const ICONS = {
  ShieldCheck,
  Sparkles,
  Flame,
  Compass,
  HeartHandshake,
  Leaf,
};

export default function WhyChooseUs() {
  const [leadItem, ...restItems] = WHY_CHOOSE_ITEMS;
  const LeadIcon = ICONS[leadItem.icon] || ShieldCheck;

  return (
    <section className="bg-luxury-primary relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.24em] text-[#FF7A18] uppercase">
              Our Guiding Standards
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.4vw,2.9rem)] leading-tight font-bold text-white">
              Why Families Trust <span className="text-gold-gradient">Our Guidance</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Every recommendation balances visual festive joy with thoughtful preparation, open-ground awareness, and community respect.
          </p>
        </ScrollReveal>

        {/* Asymmetric Modern Bento Layout */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Featured Anchor Card */}
          <ScrollReveal className="lg:col-span-5">
            <Card className="relative flex h-full flex-col justify-between overflow-hidden p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#FF7A18]/18 blur-[80px]"
              />
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F7C948]/40 bg-gradient-to-br from-[#FF7A18]/25 to-[#F43F5E]/15 text-[#F7C948]">
                    <LeadIcon className="h-7 w-7" />
                  </div>
                  <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.22em] text-[#F7C948]/60">
                    01
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#FF7A18] uppercase">
                    Core Pillar
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                    {leadItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    {leadItem.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-editorial text-xl italic text-[#F7C948]/90">
                  “Warm guidance rooted in care, clarity, and timeless celebration.”
                </p>
              </div>
            </Card>
          </ScrollReveal>

          {/* Secondary Grid */}
          <ScrollReveal stagger={0.06} className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {restItems.map((item, idx) => {
              const Icon = ICONS[item.icon] || Sparkles;
              const num = String(idx + 2).padStart(2, '0');
              return (
                <Card
                  key={item.id}
                  className={`group p-6 ${idx === restItems.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF7A18]/35 bg-gradient-to-br from-[#FF7A18]/20 to-[#F43F5E]/10 text-[#F7C948] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-[family-name:var(--font-heading)] text-[11px] font-semibold tracking-widest text-white/35">
                      {num}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
