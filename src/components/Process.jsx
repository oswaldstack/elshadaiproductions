import React, { useEffect, useRef } from 'react';
import { animate, svg } from 'animejs';
import { PROCESS_STEPS } from '../data/siteData';
import './Process.css';

const Process = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!sectionRef.current) return;

    const line = sectionRef.current.querySelector('.process-svg-line');
    if (!line) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animate(svg.createDrawable(line), {
            draw: ['0 0', '0 1'],
            duration: 950,
            ease: 'inOut(2)',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section process" id="process" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>How We <span className="text-gradient-gold">Work</span></h2>
          <p>A clear, collaborative workflow from first demo to final release</p>
        </div>

        <div className="process-track-wrapper">
          <svg className="process-svg-track" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true">
            <line
              className="process-svg-line"
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#f59e0b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <ol className="process-timeline">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="process-step">
                <div className="process-step-num" aria-hidden="true">{item.step}</div>
                <div className="process-step-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
