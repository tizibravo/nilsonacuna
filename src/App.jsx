import { useEffect } from 'react';
import Lenis from 'lenis';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ManifestoSection from './components/ManifestoSection';
import ServicesGrid from './components/ServicesGrid';
import ClientGallery from './components/ClientGallery';
import DiagnosticBuilder from './components/DiagnosticBuilder';
import AboutLocation from './components/AboutLocation';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  useEffect(() => {
    const isDesktop = window.innerWidth >= 900;
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isDesktop || isTouchDevice || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-3 focus:rounded-md focus:bg-[#C59348] focus:text-[#0F0F10] focus:font-bold focus:text-sm"
      >
        Saltar al contenido principal
      </a>
      <IntroLoader />
      <Navbar />
      <main id="contenido-principal">
        <Hero />
        <ManifestoSection />
        <ServicesGrid />
        <ClientGallery />
        <DiagnosticBuilder />
        <AboutLocation />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}