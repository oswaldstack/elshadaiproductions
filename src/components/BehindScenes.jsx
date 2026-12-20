import MediaLink from './MediaLink';
import { useEffect, useRef, useState } from 'react';
import { Arrow, Close } from './Icons';
import './BehindScenes.css';

const stills = [
  {
    src: '/images/crew/wide-shot.webp',
    alt: 'Wide view of the crew filming on a railway bridge surrounded by trees and hills.',
    title: 'Setting the scene',
  },
  {
    src: '/images/crew/gimbal.webp',
    alt: 'Two crew members adjusting the camera on a gimbal beside the rails.',
    title: 'Balancing the camera',
  },
  {
    src: '/images/crew/on-location.webp',
    alt: 'The crew lining up a shot of a performer against the river and hills.',
    title: 'Framing the performance',
  },
];

function PhotoViewer({ start, onDismiss }) {
  const [index, setIndex] = useState(start);
  const modal = useRef(null);
  const photo = stills[index];

  useEffect(() => {
    const dialog = modal.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function step(direction) {
    setIndex(current => (current + direction + stills.length) % stills.length);
  }

  return (
    <dialog ref={modal} className="photo-viewer" aria-label="Behind the scenes"
      onCancel={onDismiss}
      onClick={event => { if (event.target === modal.current) onDismiss(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}>
      <div>
        <button className="round photo-close" aria-label="Close photo" onClick={onDismiss}><Close /></button>
        <img width="1920" height="1080" src={photo.src} alt={photo.alt} />
        <div className="photo-caption">
          <p aria-live="polite"><span>0{index + 1} / 0{stills.length}</span>{photo.title}</p>
          <button className="round" aria-label="Previous photo" onClick={() => step(-1)}><Arrow direction="left" /></button>
          <button className="round" aria-label="Next photo" onClick={() => step(1)}><Arrow /></button>
        </div>
      </div>
    </dialog>
  );
}

export default function BehindScenes() {
  const [selected, setSelected] = useState(null);
  return (
    <section className="on-set" id="behind-the-scenes" aria-labelledby="stills-heading">
      <h3 id="stills-heading">Behind the scenes</h3>
      <div className="stills">
        {stills.map((photo, index) => (
          <MediaLink href={photo.src} key={photo.src} className="still" onOpen={() => setSelected(index)}
            aria-label={'View photo ' + (index + 1) + ', ' + photo.title}>
            <img loading="lazy" width="1920" height="1080" src={photo.src} alt={photo.alt} />
            <span>{photo.title}<Arrow direction="out" /></span>
          </MediaLink>
        ))}
      </div>
      {selected !== null && <PhotoViewer start={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
