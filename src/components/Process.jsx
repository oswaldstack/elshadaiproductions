import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteData';
import './Process.css';

const STAGE_IMAGES = [
  '/images/hero-studio.webp',
  '/images/services-bg.webp',
  '/images/studio-setup.webp',
  '/images/contact-bg.webp',
];

const Process = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 960px)').matches;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.process-scrolly-wrapper',
        start: 'top top+=80',
        end: '+=2000',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollPct(Math.round(p * 100));
          const idx = Math.min(
            PROCESS_STEPS.length - 1,
            Math.floor(p * PROCESS_STEPS.length)
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section className="section process" id="process" ref={sectionRef}>
      <div className="container">
        <div className="process-scrolly-wrapper">
          <div className="section-header">
            <h2>How We <span className="text-gradient-gold">Work</span></h2>
            <p>A clear, collaborative workflow from first demo to final release</p>
          </div>

          <div className="process-progress-bar" aria-hidden="true">
            <div className="process-progress-fill" style={{ width: `${scrollPct}%` }} />
          </div>

          <div className="process-scrolly-grid">
            <ol className="process-chapters">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={item.step}
                    className={`process-chapter ${isActive ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="process-chapter-btn"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'step' : undefined}
                    >
                      <span className="process-step-num">{item.step}</span>
                      <span className="process-step-body">
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="process-visual-stage" aria-live="polite">
              <div className="process-visual-frame">
                <div className="process-visual-media">
                  {STAGE_IMAGES.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${PROCESS_STEPS[idx].title} — Elshadai Productions`}
                      width="1344"
                      height="756"
                      loading="lazy"
                      decoding="async"
                      className={`process-stage-img ${idx === activeIndex ? 'visible' : ''}`}
                    />
                  ))}
                </div>
                <div className="process-stage-caption">
                  <div className="process-stage-caption-top">
                    <span className="process-stage-badge">
                      Stage {currentStep.step} / 0{PROCESS_STEPS.length}
                    </span>
                  </div>
                  <h3>{currentStep.title}</h3>
                  <p>{currentStep.description}</p>
                  <a href="#contact" className="btn btn-primary btn-sm">
                    Start Your Project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
