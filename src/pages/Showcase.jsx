import { useMemo, useState } from 'react';
import { Expand, Info, Sparkles } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ScrollReveal from '../components/effects/ScrollReveal';
import ParticleBackground from '../components/effects/ParticleBackground';
import Card from '../components/ui/Card';
import ImageModal from '../components/ui/ImageModal';
import OptimizedImage from '../components/ui/OptimizedImage';
import { COLLECTIONS } from '../data/collections';
import { usePageMeta } from '../hooks/usePageMeta';
import { assetUrl } from '../utils/assetUrl';

export default function Showcase() {
  usePageMeta({
    title: 'Collection Showcase',
    description:
      'Explore an informational visual gallery of curated Indian festive fireworks styles, sparklers, and aerial displays.',
  });

  const categories = useMemo(
    () => ['All', ...new Set(COLLECTIONS.map((c) => c.category))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItem, setActiveItem] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? COLLECTIONS
      : COLLECTIONS.filter((c) => c.category === selectedCategory);

  return (
    <PageTransition>
      {/* Cinematic Header */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-34 sm:pb-18">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/sparklers-wide.webp')}
            alt="Golden festive sparklers glowing against midnight crimson bokeh"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080810] via-[#080810]/75 to-[#080810]" />
        </div>
        <ParticleBackground density="subtle" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/30 bg-[#11111B]/70 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FFD700] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
            Informational Visual Showcase
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.3rem,5vw,4.25rem)] font-bold text-white">
            Curated{' '}
            <span className="font-editorial text-festive-gradient text-[1.12em] font-semibold italic">
              Collection
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Explore categories crafted for open-sky spectacles and intimate family sparkler traditions. Displayed purely for informational reference—no online pricing or ordering.
          </p>
        </div>
      </section>

      {/* Filter Bar + Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter collection categories"
            className="mb-10 flex flex-wrap justify-center gap-2.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition sm:text-sm ${
                    active
                      ? 'border border-[#FFD700]/60 bg-gradient-to-r from-[#FF6B00] to-[#FF2448] text-white shadow-[0_0_20px_rgba(255,107,0,0.35)]'
                      : 'border border-white/12 bg-[#11111B]/80 text-[#A1A1AA] hover:border-[#FFD700]/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Non-transactional Informational Banner */}
          <div className="mb-8 flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-[#11111B]/70 px-4 py-3 text-xs text-[#A1A1AA] sm:text-sm">
            <Info className="h-4 w-4 shrink-0 text-[#FFD700]" />
            <span>
              Click any display card to inspect details and recommended outdoor awareness notes.
            </span>
          </div>

          <ScrollReveal stagger={0.07} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Card
                key={item.id}
                tilt
                className="group flex flex-col overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="relative flex h-full w-full flex-col text-left focus-visible:outline-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <OptimizedImage
                      src={item.image}
                      alt={item.title}
                      wrapperClassName="h-full w-full"
                      className="transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent opacity-80"
                    />
                    <span className="absolute top-4 left-4 rounded-full border border-[#FF6B00]/45 bg-[#080810]/75 px-3 py-1 text-[11px] font-medium text-[#FFD700] backdrop-blur-md">
                      {item.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080810]/70 text-white opacity-0 transition group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white transition-colors group-hover:text-[#FFD700]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <ImageModal item={activeItem} onClose={() => setActiveItem(null)} />
    </PageTransition>
  );
}

