import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROJECTS } from '../data/siteData';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const featured = PROJECTS[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-video',
        { scale: 1.08, opacity: 0.35 },
        { scale: 1, opacity: 0.92, duration: 1.25, ease: 'power3.out' }
      )
        .from(
          '.hero-reveal',
          {
            y: 32,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
          },
          '-=0.95'
        )
        .from(
          '.hero-reel-card',
          {
            x: 36,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.65'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-video-wrapper">
        <img
          src="/images/hero-studio.webp"
          alt=""
          width="1344"
          height="756"
          fetchPriority="high"
          decoding="async"
          className="hero-video"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="rec-indicator hero-reveal">
            <span className="rec-dot" aria-hidden="true"></span> REC
          </div>
          <h1 className="hero-reveal">
            Where <span className="text-gradient-gold">Faith</span> Meets <br />
            <span className="text-gradient-gold">Creativity</span>
          </h1>
          <p className="hero-reveal">
            Creating powerful Christian media that inspires hearts and transforms lives. Top-tier production from Thoothukudi.
          </p>
          <div className="hero-buttons hero-reveal">
            <a href="#projects" className="btn btn-primary">
              <span className="eq-bars" aria-hidden="true">
                <span></span><span></span><span></span><span></span>
              </span>
              Listen Now
            </a>
            <a href="#services" className="btn btn-outline">Our Services</a>
          </div>
        </div>

        <aside className="hero-reel-card" aria-label="Featured studio release">
          <a href={featured.link} target="_blank" rel="noopener noreferrer" className="hero-reel-link">
            <div className="hero-reel-thumb">
              <img
                src={`https://img.youtube.com/vi/${featured.videoId}/maxresdefault.jpg`}
                alt={`${featured.title} - ${featured.type}`}
                width="1280"
                height="720"
                decoding="async"
              />
              <span className="hero-reel-play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.14v14l11-7-11-7Z" />
                </svg>
              </span>
            </div>
            <div className="hero-reel-meta">
              <span className="hero-reel-kicker">{featured.type}</span>
              <strong>{featured.title}</strong>
            </div>
          </a>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
