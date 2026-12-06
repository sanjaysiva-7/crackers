import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TESTIMONIALS } from '../../data/collections';
import ScrollReveal from '../effects/ScrollReveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const { prefersReducedMotion } = useReducedMotion();

  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="bg-luxury-primary relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 space-y-3 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.22em] text-[#FF6B00] uppercase">
            Community Voices (Sample Placeholders)
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.8rem,3.4vw,2.75rem)] font-bold text-white">
            Shared <span className="text-gold-gradient">Celebration Stories</span>
          </h2>
        </ScrollReveal>

        <div className="glow-border-card relative overflow-hidden rounded-3xl p-7 sm:p-12">
          <Quote
            aria-hidden="true"
            className="absolute top-6 right-6 h-14 w-14 text-[#FF6B00]/15 sm:h-20 sm:w-20"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <p className="font-editorial text-2xl leading-snug font-medium italic text-white/95 sm:text-3xl">
                “{current.quote}”
              </p>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFD700]/45 bg-gradient-to-br from-[#FF6B00]/30 to-[#FF2448]/20 font-[family-name:var(--font-heading)] text-sm font-bold text-[#FFD700]">
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{current.name}</p>
                    <p className="text-xs text-[#A1A1AA]">{current.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#FFD700] hover:text-[#FFD700]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#FFD700] hover:text-[#FFD700]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicator dots */}
          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === index ? 'w-8 bg-[#FFD700]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

