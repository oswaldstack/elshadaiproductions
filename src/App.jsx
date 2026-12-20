import React from 'react';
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

function App() {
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
        <Services />
        <Process />
        <Projects />
        <About />
        <Team />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCtaRail />
    </>
  );
}

export default App;
