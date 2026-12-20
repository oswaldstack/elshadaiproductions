import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TEAM } from '../data/siteData';
import './Team.css';

const Team = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.team-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.team-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section team" id="team" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Our Team</span>
          <h2>Meet the <span className="text-gradient-gold">Creatives</span></h2>
          <p>Passionate professionals dedicated to excellence in media production</p>
        </div>

        <div className="team-grid">
          {TEAM.map((member) => {
            const content = (
              <div className="team-card glass-card">
                <div className="team-image">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role} at Elshadai Productions`}
                    width={member.width}
                    height={member.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="team-overlay"></div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            );

            if (member.link) {
              return (
                <a
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={member.name}
                  className="team-member-link"
                  aria-label={`${member.name} - ${member.role} (opens LinkedIn profile)`}
                >
                  {content}
                </a>
              );
            }

            return <div key={member.name}>{content}</div>;
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
