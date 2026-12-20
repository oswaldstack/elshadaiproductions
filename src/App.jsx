import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { SectionProgress, ChromaRail } from './components/ChromaRail';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import About from './components/About';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyCtaRail from './components/StickyCtaRail';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SectionProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <ChromaRail />
        <Services onSelectService={setSelectedService} />
        <Process />
        <Projects />
        <About />
        <Team />
        <FAQ />
        <Contact selectedService={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer />
      <StickyCtaRail />
    </>
  );
}

export default App;
