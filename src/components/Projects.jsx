import MediaLink from './MediaLink';
import { useState } from 'react';
import { PROJECTS } from '../data/siteData';
import { Arrow, Play } from './Icons';
import BehindScenes from './BehindScenes';
import './Projects.css';

const filters = ['All', 'Music Video', 'Worship Album'];

export default function Projects({ onPlay }) {
  const [filter, setFilter] = useState('All');
  const visible = PROJECTS.filter(project => filter === 'All' || project.type === filter);

  return <section id="projects" className="section projects">
    <div className="container">
      <div className="section-heading">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter releases">
          {filters.map(type => <button key={type} onClick={() => setFilter(type)}
            aria-pressed={filter === type}>{type === 'All' ? type : type + 's'}</button>)}
        </div>
      </div>
      <div className="releases">
        {visible.map(project => <article key={project.videoId}>
          <MediaLink className="cover" href={project.path || project.link} onOpen={() => onPlay(project)} aria-label={'Play ' + project.title}>
            <span aria-hidden="true">{project.title}</span>
            <img loading="lazy" width="1280" height="720" alt=""
              src={'https://i.ytimg.com/vi/' + project.videoId + '/maxresdefault.jpg'}
              onLoad={e => { if (e.target.naturalWidth < 300) e.target.hidden = true; }}
              onError={e => { e.target.hidden = true; }} />
            <span className="disc"><Play/></span>
          </MediaLink>
          <div className="release-info">
            <div><h3>{project.title}</h3><p>{project.type}</p>
              {project.path && <a className="credit-link" href={project.path}>Watch Unga Anbu and see the credits</a>}</div>
            <a className="text-link" href={project.link} target="_blank" rel="noreferrer"
              aria-label={'Watch ' + project.title + ' on YouTube'}>YouTube <Arrow direction="out"/></a>
          </div>
        </article>)}
      </div>
      <BehindScenes />
    </div>
  </section>;
}
