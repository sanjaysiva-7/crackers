import { useMemo, useState } from 'react';
import { HelpCircle, Search } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ParticleBackground from '../components/effects/ParticleBackground';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { FAQ_CATEGORIES, FAQS } from '../data/faqs';
import { usePageMeta } from '../hooks/usePageMeta';

export default function FAQ() {
  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Find clear answers about shop details, opening hours, safety awareness, and responsible celebrations.',
  });

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <PageTransition>
      <section className="bg-luxury-primary relative overflow-hidden pt-28 pb-14 sm:pt-34 sm:pb-18">
        <ParticleBackground density="subtle" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/30 bg-[#11111B]/75 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FFD700] uppercase">
            <HelpCircle className="h-3.5 w-3.5 text-[#FF6B00]" />
            Knowledge Desk
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.2rem,5vw,4rem)] font-bold text-white">
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
            Search by keyword or filter by topic to explore general store information, safety guidance, and responsible celebration practices.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Search Input */}
          <div className="relative mb-6">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#A1A1AA]" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., safety, hours, ordering, sparklers)..."
              className="w-full rounded-2xl border border-white/15 bg-[#11111B] py-3.5 pr-4 pl-12 text-base text-white placeholder:text-[#A1A1AA] focus:border-[#FFD700] focus:outline-none sm:text-sm"
            />
          </div>

          {/* Category Filter Buttons */}
          <div className="mb-8 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? 'border border-[#FFD700]/60 bg-gradient-to-r from-[#FF6B00] to-[#FF2448] text-white'
                      : 'border border-white/12 bg-[#11111B] text-[#A1A1AA] hover:border-[#FFD700]/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredFaqs.length > 0 ? (
            <Accordion items={filteredFaqs} defaultOpenId={filteredFaqs[0].id} />
          ) : (
            <div className="glass-card rounded-2xl p-10 text-center">
              <p className="text-base text-white">No matching questions found for “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 text-sm font-medium text-[#FFD700] underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="glow-border-card mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl p-7 text-center sm:flex-row sm:p-9 sm:text-left">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                Still have a general enquiry?
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Use our informational contact desk for store hours, location, or guidance questions.
              </p>
            </div>
            <Button to="/contact" variant="primary" className="shrink-0">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

