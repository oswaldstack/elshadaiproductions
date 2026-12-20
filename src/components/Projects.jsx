import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROJECTS } from '../data/siteData';
import './Projects.css';

const CATEGORIES = ['All', 'Music Video', 'Worship Album'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const gridRef = useRef(null);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeFilter);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.project-image-wrapper img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.project-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="projects-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h2>Featured <span className="text-gradient-gold">Projects</span></h2>
            <p>Our latest works in music and video production</p>
          </div>

          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                aria-pressed={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {filtered.map((project) => (
            <article key={project.videoId} className="project-card glass-card">
              <div className="project-image-wrapper">
                <img
                  src={`https://img.youtube.com/vi/${project.videoId}/maxresdefault.jpg`}
                  alt={`${project.title} - ${project.type} by Elshadai Productions`}
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-overlay">
                  <button
                    type="button"
                    className="play-btn"
                    onClick={() => setActiveVideo(project)}
                    aria-label={`Play ${project.title} (${project.type})`}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.14v14l11-7-11-7Z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="project-info">
                <div>
                  <h3>{project.title}</h3>
                  <span className="project-type">{project.type}</span>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-ext-link"
                  aria-label={`Open ${project.title} on YouTube`}
                >
                  YouTube ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-start' }}>
          <a href="#contact" className="btn btn-primary">
            Produce a Project Like This
          </a>
        </div>
      </div>

      {activeVideo && (
        <div
          className="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-header">
              <div>
                <strong>{activeVideo.title}</strong>
                <span>{activeVideo.type}</span>
              </div>
              <button
                type="button"
                className="video-modal-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
              >
                ×
              </button>
            </div>
            <div className="video-modal-frame">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
