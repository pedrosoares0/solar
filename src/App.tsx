import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactRibbon } from './components/ImpactRibbon';
import { SolutionsStage } from './components/SolutionsStage';
import {
  SavingsSimulator,
  type SimulationSummary,
} from './components/SavingsSimulator';
import { ProjectsBento } from './components/ProjectsBento';
import { ProcessTimeline } from './components/ProcessTimeline';
import { AboutAndTestimonials } from './components/AboutAndTestimonials';
import { GalleryCarousel } from './components/GalleryCarousel';
import { FaqSection } from './components/FaqSection';
import { FaqAndContact } from './components/FaqAndContact';
import { Footer } from './components/Footer';
import GradualBlur from './components/ui/GradualBlur';
import { BackToTopButton } from './components/ui/BackToTopButton';
import { SectionReveal } from './components/ui/Primitives';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [simulation, setSimulation] = useState<SimulationSummary | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth inertial scroll via Lenis (disabled automatically if prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -72 });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setSimulation(null);
  };

  const handleApplySimulation = (summary: SimulationSummary) => {
    setSimulation(summary);
    setSelectedService(
      summary.withBattery
        ? 'Sistemas Híbridos & Baterias'
        : summary.profile === 'Empresa'
        ? 'Instalações Elétricas & Solar Empresarial'
        : 'Autoconsumo Solar Fotovoltaico'
    );
  };

  const handleClearContext = () => {
    setSelectedService(null);
    setSimulation(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A1628] text-white">
        <Navbar onOpenContact={() => {}} />

        <main>
          <Hero onOpenContact={() => {}} />

          <SectionReveal>
            <ImpactRibbon />
          </SectionReveal>

          <SectionReveal>
            <SolutionsStage onSelectService={handleSelectService} />
          </SectionReveal>

          <SectionReveal>
            <SavingsSimulator onApplySimulation={handleApplySimulation} />
          </SectionReveal>

          <SectionReveal preserveSticky>
            <ProjectsBento onSelectProject={handleSelectService} />
          </SectionReveal>

          <SectionReveal preserveSticky>
            <ProcessTimeline />
          </SectionReveal>

          <SectionReveal>
            <AboutAndTestimonials />
          </SectionReveal>

          <SectionReveal>
            <GalleryCarousel />
          </SectionReveal>

          <SectionReveal>
            <FaqSection />
          </SectionReveal>

          <SectionReveal>
            <FaqAndContact
              selectedService={selectedService}
              simulation={simulation}
              onClearContext={handleClearContext}
            />
          </SectionReveal>
        </main>

        <SectionReveal>
          <Footer />
        </SectionReveal>

        <BackToTopButton onScrollTop={handleScrollTop} />

        <GradualBlur
          target="page"
          position="bottom"
          height="3.25rem"
          strength={0.65}
          layers={2}
          curve="ease-out"
          autoHide
        />
      </div>
    </MotionConfig>
  );
}
