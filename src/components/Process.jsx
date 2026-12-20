import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';
import './Process.css';

const photos = ['hero-studio', 'crew/gimbal', 'studio-setup', 'contact-bg'];

export default function Process() {
  const timeline = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = [...timeline.current.children];
    const update = () => {
      const line = window.innerHeight * (window.innerWidth <= 760 ? .62 : .5);
      const last = steps.findLastIndex(step => step.getBoundingClientRect().top <= line);
      setActive(Math.max(0, last));
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  return <section className="section process" id="process">
    <div className="container process-grid">
      <div className="stage">
        <h2>From demo <br/>to release</h2>
        <div className="stage-photo" aria-hidden="true">
          {photos.map((photo,i) => <img key={photo} alt="" width="1344" height="756"
            src={'/images/' + photo + '.webp'} loading="lazy" className={active === i ? 'current' : ''}/>)}
        </div>
        <div className="timeline" aria-label="Jump to a production step">
          {PROCESS_STEPS.map(({ step, title }, i) =>
            <a href={'#step-' + step} key={step} aria-label={title}
              aria-current={active === i ? 'step' : undefined}>{step}</a>)}
        </div>
      </div>
      <ol className="steps" ref={timeline}>
        {PROCESS_STEPS.map(({ step, title, description }, i) =>
          <li key={step} id={'step-' + step} className={active === i ? 'current' : ''}>
            <span>{step}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>)}
      </ol>
    </div>
  </section>;
}
