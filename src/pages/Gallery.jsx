import { useState } from 'react';
import { Expand } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ParticleBackground from '../components/effects/ParticleBackground';
import ImageModal from '../components/ui/ImageModal';
import OptimizedImage from '../components/ui/OptimizedImage';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Gallery() {
  usePageMeta({
    title: 'Festive Gallery',
    description:
      'Immersive masonry gallery capturing Indian festive lights, courtyard fountains, sparklers, and midnight celebrations.',
  });

  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((idx) => (idx - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setSelectedIndex((idx) => (idx + 1) % items.length);
  };

  return (
    <PageTransition>
      <section className="bg-luxury-primary relative overflow-hidden pt-28 pb-14 sm:pt-34 sm:pb-18">
        <ParticleBackground density="subtle" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold tracking-[0.24em] text-[#FF6B00] uppercase">
            Visual Chronicles
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(2.3rem,5vw,4.25rem)] font-bold text-white">
            Festive{' '}
            <span className="font-editorial text-gold-gradient text-[1.12em] font-semibold italic">
              Gallery
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Captured moments of warm lantern skies, courtyard fountains, and luminous community evenings. Click any photograph to open full-screen preview.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Chips */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? 'border border-[#FFD700]/60 bg-gradient-to-r from-[#FF6B00] to-[#FF2448] text-white'
                      : 'border border-white/12 bg-[#11111B]/80 text-[#A1A1AA] hover:border-[#FFD700]/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry Columns */}
          <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="glow-border-card group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left"
              >
                <OptimizedImage
                  src={item.image}
                  alt={item.title}
                  wrapperClassName={`w-full ${item.aspect}`}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080810] via-[#080810]/20 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080810]/70 text-white opacity-0 transition group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
                <div className="absolute right-0 bottom-0 left-0 p-5">
                  <span className="text-[11px] font-semibold tracking-wider text-[#FFD700] uppercase">
                    {item.category}
                  </span>
                  <h2 className="mt-0.5 font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ImageModal
        item={activeItem}
        hasNav={items.length > 1}
        onPrev={handlePrev}
        onNext={handleNext}
        onClose={() => setSelectedIndex(null)}
      />
    </PageTransition>
  );
}

