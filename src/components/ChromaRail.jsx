import React, { useEffect, useState } from 'react';
import './ChromaRail.css';

const RAIL_ITEMS = [
  'Music Production',
  'Video Production',
  'Live Streaming',
  'Mixing & Mastering',
  'Thoothukudi, Tamil Nadu',
];

export const SectionProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="chroma-progress-track" aria-hidden="true">
      <div className="chroma-progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
};

export const ChromaRail = () => {
  return (
    <div className="chroma-rail-band" aria-label="Studio capabilities">
      <div className="container chroma-rail-inner">
        {RAIL_ITEMS.map((item, i) => (
          <React.Fragment key={item}>
            <span className="chroma-rail-item">{item}</span>
            {i < RAIL_ITEMS.length - 1 && <span className="chroma-rail-dot" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
