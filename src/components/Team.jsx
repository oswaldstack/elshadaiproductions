import { TEAM } from '../data/siteData';
import { Arrow } from './Icons';
import './Team.css';

export default function Team() {
  return <section className="paper team" id="team">
    <div className="container">
      <h2 className="section-heading">Meet the team</h2>
      <ul className="portraits">
        {TEAM.map(person => <li key={person.id} id={person.id}>
          <img src={person.image} alt={person.name} loading="lazy" width={person.width} height={person.height}/>
          <h3>{person.portfolio ? <a href={person.portfolio} aria-label="John Allson’s portfolio">
            {person.name}<Arrow direction="out"/></a> : person.name}</h3>
          <p>{person.role}</p>
          {person.startup && <div className="advisor-links">
            <p>John also runs <a href={person.startup.url}>{person.startup.name}</a>.</p>
            <a href={person.portfolio}>Portfolio</a>
            <a href={person.link}>LinkedIn</a>
          </div>}
        </li>)}
      </ul>
    </div>
  </section>;
}
