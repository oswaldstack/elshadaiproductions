import MediaLink from './MediaLink';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/siteData';
import { Arrow, Play } from './Icons';
import TitleArt from './TitleArt';
import './Hero.css';

const scenes = [
  {
    image: '/images/crew/founder.webp',
    shot: 'founder',
    alt: 'John Praison, founder of Elshadai Productions, operating the camera with headphones on.',
    width: 1280,
    height: 853,
    title: ['Where faith', 'meets sound.'],
    copy: 'Gospel music and video direction for Tamil and English worship songs in Thoothukudi, Tamil Nadu.',
    label: 'Elshadai Productions',
  },
  {
    image: '/images/crew/on-location.webp',
    shot: 'location',
    alt: 'The Elshadai crew framing an outdoor shot with a handheld gimbal.',
    width: 1920,
    height: 1080,
    title: ['Worship in', 'every frame.'],
    copy: 'From the first storyboard to the final cut, we film music videos, testimonies and stories of faith.',
    label: 'Video production',
  },
  {
    image: '/images/live.webp',
    shot: 'live',
    alt: '',
    width: 1672,
    height: 941,
    title: ['Beyond the', 'church walls.'],
    copy: 'Bring your congregation together wherever they are, with live camera switching and a dedicated broadcast mix.',
    label: 'Live streaming',
  },
];

const motionQuery = '(prefers-reduced-motion: no-preference) and (min-height: 550px)';

function Waveform({ active }) {
  return <svg viewBox="0 0 180 32" className="wave" aria-hidden="true">
    {Array.from({ length: 60 }, (_, i) => {
      const height = 1 + Math.abs(Math.sin(i * 35) * Math.sin(i / 4.6)) * 13;
      return <path key={i} stroke={i < (active + 1) * 20 ? 'var(--accent)' : '#fff7'}
        strokeWidth="1.5" d={'M' + (i * 3 + 1) + ' ' + (16 - height) + 'v' + height * 2} />;
    })}
  </svg>;
}

export default function Hero({ onPlay }) {
  const story = useRef(null);
  const frame = useRef(null);
  const [index, setIndex] = useState(0);
  const scene = scenes[index];

  useEffect(() => {
    const media = matchMedia(motionQuery);
    const update = () => {
      if (!media.matches) return;
      const { top, height } = story.current.getBoundingClientRect();
      if (top < -height) return;
      const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - frame.current.offsetHeight)));
      setIndex(Math.round(progress * (scenes.length - 1)));
      frame.current.style.setProperty('--zoom', 1 + .075 * progress);
    };
    update();
    media.addEventListener('change', update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function showScene(next) {
    const target = (next + scenes.length) % scenes.length;
    const rect = story.current.getBoundingClientRect();
    const distance = rect.height - frame.current.offsetHeight;
    if (matchMedia(motionQuery).matches && distance > 0) {
      window.scrollTo({ top: window.scrollY + rect.top + target * distance / (scenes.length - 1), behavior: 'instant' });
    }
    setIndex(target);
  }

  return (
    <section id="home" className="hero" ref={story} aria-label="Studio introduction">
      <div className="hero-frame" ref={frame}>
        <div className="hero-art">
          {scenes.map(({image, shot, alt, width, height}, i) =>
            <div key={image} aria-hidden={i !== index}
              className={'shot shot-' + shot + (i === index ? ' showing' : '')}>
              <img src={image} alt={alt} width={width} height={height} fetchPriority={i ? 'low' : 'high'} />
            </div>)}
        </div>
        <div className="container hero-layout">
          <div className="hero-main">
            <div key={scene.label} className="scene-copy" aria-live="polite">
              <div className="hero-label"><span/>{scene.label}</div>
              <h1><TitleArt lines={scene.title}/></h1>
              <p>{scene.copy}</p>
            </div>
            <div className="hero-actions">
              <MediaLink className="pill" href={PROJECTS[0].path} onOpen={() => onPlay(PROJECTS[0])}><Play />Watch our work</MediaLink>
              {scene.shot === 'location'
                ? <a href="#behind-the-scenes" className="text-link">On set <Arrow direction="in"/></a>
                : <a href="#services" className="text-link">Our services <Arrow direction="in"/></a>}
            </div>
          </div>
          {scene.shot === 'founder' && <div className="founder-credit">
            <strong>John Praison</strong>
            <span>Founder &amp; Music Director</span>
          </div>}
          <div className="scene-controls">
            <a href="#projects" className="explore" aria-label="Explore selected work"><Arrow direction="down"/><span>Scroll to explore</span></a>
            <div className="scene-counter" aria-label={'Scene ' + (index + 1) + ' of 3'}>
              0{index + 1}<Waveform active={index}/><span>03</span>
            </div>
            <div className="scene-buttons">
              <button className="round" aria-label="Previous scene" onClick={() => showScene(index - 1)}><Arrow direction="left"/></button>
              <button className="round" aria-label="Next scene" onClick={() => showScene(index + 1)}><Arrow/></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
