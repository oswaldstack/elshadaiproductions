import { SERVICES } from '../data/siteData';
import { Arrow } from './Icons';
import './Services.css';

export default function Services({ onSelectService }) {
  return <section id="services" className="section services paper">
    <div className="container services-grid">
      <div>
        <h2>Our services</h2>
        <p>Elshadai Productions offers gospel music direction, video direction and church live streaming in Thoothukudi (Tuticorin), Tamil Nadu.</p>
        <p>We work in Tamil and English with artists and churches across Tirunelveli, Madurai and Chennai. You can also send us a demo for remote production.</p>
      </div>
      <div>
        {SERVICES.map((service, index) => <article key={service.id}>
          <h3><a href={service.path}>{service.heading}<Arrow direction="out"/></a></h3>
          <a className="ta-guide" href={'/ta' + service.path} lang="ta" hrefLang="ta">{service.tamil}</a>
          <details name="service" open={index === 0} id={service.id}>
            <summary>What’s included</summary>
            <p>{service.summary}</p>
            <ul>{service.points.map(point => <li key={point}>{point}</li>)}</ul>
            <a className="pill" href="#contact" onClick={() => onSelectService(service.id)}>Request a quote <Arrow direction="in"/></a>
          </details>
        </article>)}
      </div>
    </div>
  </section>;
}
