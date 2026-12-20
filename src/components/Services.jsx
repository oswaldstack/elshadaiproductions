import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SERVICES } from '../data/siteData';
import './Services.css';

const SERVICE_ICONS = {
  'music-production': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  'video-production': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="m10 9 5 3-5 3Z" />
    </svg>
  ),
  'live-streaming': (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
    </svg>
  ),
};

const Services = ({ onSelectService }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section services" id="services" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Our <span className="text-gradient-gold">Services</span></h2>
          <p>Professional media production services for churches and Christian artists</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((svc, idx) => (
            <div key={svc.id} className="service-card glass-card">
              <div className="service-top-row">
                <div className="service-icon">{SERVICE_ICONS[svc.id]}</div>
                <span className="service-index" aria-hidden="true">0{idx + 1}</span>
              </div>
              <h3>{svc.title}</h3>
              <p className="service-summary">{svc.summary}</p>
              <ul>
                {svc.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <a
                href="#contact"
                className="btn btn-outline btn-sm"
                onClick={() => onSelectService && onSelectService(svc.id)}
              >
                Get Quote
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
