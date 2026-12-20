import { useEffect, useRef } from 'react';
import { PROJECTS } from '../data/siteData';
import { Arrow, Close } from './Icons';

export default function Player({ video, onChange }) {
  const player = useRef(null);
  const next = PROJECTS[(PROJECTS.indexOf(video) + 1) % PROJECTS.length];

  useEffect(() => {
    const dialog = player.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog className="player" ref={player} aria-labelledby="player-title"
      onCancel={() => onChange(null)}
      onClick={event => { if (event.target === event.currentTarget) onChange(null); }}>
      <div>
        <div className="player-bar">
          <h2 id="player-title">{video.title}</h2>
          <button className="round" aria-label="Close video" onClick={() => onChange(null)}><Close/></button>
        </div>
        <iframe key={video.videoId} title={video.title}
          src={'https://www.youtube-nocookie.com/embed/' + video.videoId + '?autoplay=1&rel=0'}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen/>
        <div className="player-bar">
          <a href={video.link} target="_blank" rel="noreferrer" className="text-link">Open on YouTube <Arrow direction="out"/></a>
          <button className="text-link" onClick={() => onChange(next)}>Next release <Arrow/></button>
        </div>
      </div>
    </dialog>
  );
}
