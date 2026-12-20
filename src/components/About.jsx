import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-img', {
        clipPath: 'inset(0 0 100% 0)',
        scale: 1.05,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-image-wrapper',
          start: 'top 80%',
          once: true,
        },
      });

      const counters = sectionRef.current.querySelectorAll('[data-count-target]');
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-count-target'));
        const suffix = el.getAttribute('data-count-suffix') || '';
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.stats-container',
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(state.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">Our <span className="text-gradient-gold">Story</span></h2>
            <p>
              Elshadai Productions is a Tamilnadu-based premium audio and video production studio, founded by John Praison, dedicated to creating powerful gospel music, worship visuals, cinematic lyric videos, and high-quality media content.
            </p>
            <p>
              We specialize in music production, mixing, mastering, worship video shoots, promo reels, color grading, and post-production, helping artists, churches, ministries, and brands bring their vision to life with excellence.
            </p>
            <p>
              With a passion for creativity and spiritual storytelling, our mission is to produce content that not only sounds professional and looks cinematic, but also carries purpose, emotion, and impact.
            </p>
            <p>
              From studio recording sessions to full-scale video production, every project at Elshadai Productions is crafted with precision, faith, and premium quality.
            </p>

            <div className="stats-container">
              <div className="stat-card glass-card">
                <h3 data-count-target="50" data-count-suffix="+">50+</h3>
                <span>Projects</span>
              </div>
              <div className="stat-card glass-card">
                <h3 data-count-target="15" data-count-suffix="+">15+</h3>
                <span>Churches Served</span>
              </div>
              <div className="stat-card glass-card">
                <h3 data-count-target="100" data-count-suffix="%">100%</h3>
                <span>Dedication</span>
              </div>
            </div>
          </div>

          <div className="about-image-wrapper">
            <img
              src="/images/studio-setup.webp"
              alt="Elshadai Productions Studio Setup in Thoothukudi"
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
              className="about-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
