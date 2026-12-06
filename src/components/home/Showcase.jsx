import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';
import ScrollReveal from '../effects/ScrollReveal';
import Card from '../ui/Card';
import OptimizedImage from '../ui/OptimizedImage';

export default function Showcase() {
  const featured = COLLECTIONS.filter((c) => c.featured);

  return (
    <section className="bg-luxury-secondary relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-[11px] font-semibold tracking-[0.24em] text-[#FF7A18] uppercase">
              Curated Categories
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.5vw,2.9rem)] leading-tight font-bold text-white">
              Signature <span className="text-festive-gradient">Collection Showcase</span>
            </h2>
            <p className="text-sm text-[#A1A1AA] sm:text-base">
              An informational overview of visual fireworks styles—from quiet golden courtyard fountains to high-altitude sky blooms.
            </p>
          </div>

          <Link
            to="/collection"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#FFD700]/60 hover:text-[#FFD700] sm:self-auto"
          >
            <span>View Full Showcase</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        {/* Responsive Bento Grid */}
        <ScrollReveal
          stagger={0.08}
          className="grid auto-rows-[235px] grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 md:auto-rows-[290px]"
        >
          {featured.map((item) => (
            <Card key={item.id} tilt className={`group overflow-hidden ${item.span}`}>
              <Link
                to="/collection"
                className="relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[1.2rem]"
              >
                <OptimizedImage
                  src={item.image}
                  alt={item.title}
                  wrapperClassName="absolute inset-0 h-full w-full"
                  className="transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07070D] via-[#07070D]/48 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#07070D]/75 px-3 py-1 text-[11px] font-medium text-[#F7C948] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100"
                >
                  Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <div className="relative z-10 p-6 sm:p-7">
                  <span className="mb-2 inline-block rounded-full border border-[#F7C948]/35 bg-[#07070D]/75 px-3 py-1 text-[11px] font-medium tracking-wider text-[#F7C948] uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white transition-colors group-hover:text-[#F7C948] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#D4D4D8]/85">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            </Card>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

