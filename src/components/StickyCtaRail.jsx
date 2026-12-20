import React, { useEffect, useState } from 'react';
import { SITE_INFO } from '../data/siteData';
import './StickyCtaRail.css';

const StickyCtaRail = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <aside className="sticky-cta-rail" aria-label="Quick studio booking">
      <a href="#contact" className="sticky-cta-link">
        <span className="sticky-cta-dot" aria-hidden="true" />
        Get Quote
      </a>
      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-cta-wa"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
      <button
        type="button"
        className="sticky-cta-close"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss quick booking bar"
      >
        ×
      </button>
    </aside>
  );
};

export default StickyCtaRail;
