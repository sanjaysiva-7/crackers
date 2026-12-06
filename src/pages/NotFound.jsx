import { Home as HomeIcon, Sparkles } from 'lucide-react';
import PageTransition from '../components/effects/PageTransition';
import ParticleBackground from '../components/effects/ParticleBackground';
import Button from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: '404 — Spark Not Found',
    description: 'The requested page could not be found.',
  });

  return (
    <PageTransition>
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-28 pb-20 text-center">
        <ParticleBackground density="rich" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B00]/15 blur-[110px]"
        />

        <div className="relative z-10 max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/30 bg-[#11111B]/80 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#FFD700] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
            Error 404
          </div>

          <div className="font-[family-name:var(--font-heading)] text-[clamp(5rem,16vw,9.5rem)] leading-none font-bold text-festive-gradient select-none">
            404
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-4xl">
            Oops! This Spark Got Lost.
          </h1>

          <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            The celebration page you’re looking for may have moved or drifted into the night sky. Let’s guide you back home.
          </p>

          <div className="pt-2">
            <Button to="/" variant="primary" size="lg">
              <HomeIcon className="h-4 w-4" />
              Return to Home
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

