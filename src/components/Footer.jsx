import React from 'react';
import { SITE_INFO } from '../data/siteData';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <div className="logo-main">Elshadai<span className="text-gradient-gold">Productions</span></div>
              <div className="company-type">{SITE_INFO.shortTagline}</div>
            </a>
            <p className="brand-desc">
              Where Faith Meets Creativity. Professional Christian music, video, and live streaming services in {SITE_INFO.location}.
            </p>
            <div className="social-links">
              {SITE_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Elshadai Productions on ${social.label}`}
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#projects">Portfolio</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#services">Music Production</a></li>
              <li><a href="#services">Video Production</a></li>
              <li><a href="#services">Live Streaming</a></li>
              <li><a href="#services">Mixing &amp; Mastering</a></li>
              <li><a href="#services">Song Composition</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Start a Project</h4>
            <p>Ready to record a worship song, shoot a music video, or stream your church service?</p>
            <a href="#contact" className="btn btn-primary" style={{ marginTop: '0.75rem' }}>
              Request a Quote
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {SITE_INFO.name}. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
