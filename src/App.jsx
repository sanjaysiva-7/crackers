import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import GlowingCursor from './components/effects/GlowingCursor';
import AmbientBackdrop from './components/effects/AmbientBackdrop';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Route-based code splitting for optimal performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Showcase = lazy(() => import('./pages/Showcase'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Celebrations = lazy(() => import('./pages/Celebrations'));
const Safety = lazy(() => import('./pages/Safety'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#080810]">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#FF6B00]/30 border-t-[#FFD700]" />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const lenisRef = useRef(null);
  const { shouldReduceEffects } = useReducedMotion();

  // Initialize Lenis smooth scroll on desktop pointer devices; keep native touch momentum on mobile
  useEffect(() => {
    if (shouldReduceEffects) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldReduceEffects]);

  // Reset scroll to top on navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#081725] text-white">
      <AmbientBackdrop />

      {/* Subtle grain noise texture */}
      <div aria-hidden="true" className="noise-overlay" />

      {/* Desktop-only ambient cursor glow */}
      <GlowingCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FFD700] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080810]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/collection" element={<Showcase />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/celebrations" element={<Celebrations />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<Privacy />} />
              <Route path="/terms-and-conditions" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

