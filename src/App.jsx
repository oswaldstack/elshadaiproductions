import { useLayoutEffect, useState } from 'react';
import { SERVICES } from './data/siteData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import About from './components/About';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Player from './components/Player';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [video, setVideo] = useState(null);

  // The browser may resolve a deep link before React mounts its target.
  useLayoutEffect(() => {
    const service = new URLSearchParams(window.location.search).get('service');
    if (SERVICES.some(item => item.id === service)) {
      const frame = requestAnimationFrame(() => setSelectedService(service));
      document.getElementById('contact').scrollIntoView({ behavior: 'instant' });
      return () => cancelAnimationFrame(frame);
    }
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero onPlay={setVideo} />
        <Projects onPlay={setVideo} />
        <Services onSelectService={setSelectedService} />
        <Process />
        <About />
        <Team />
        <FAQ />
        <Contact selectedService={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer />
      {video && <Player video={video} onChange={setVideo} />}
    </>
  );
}
