import { SITE_INFO } from '../data/siteData';
import { Brand, Arrow } from './Icons';
import './Footer.css';

export default function Footer() {
  return <footer className="container footer">
    <div>
      <Brand/>
      <nav aria-label="Social media">{SITE_INFO.socials.map(social =>
        <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="text-link">{social.label} <Arrow direction="out"/></a>
      )}</nav>
      <a className="round" href="#home" aria-label="Back to top"><Arrow direction="up"/></a>
    </div>
    <div><small>© {new Date().getFullYear()} Elshadai Productions</small>
      <a href="#team">Our team</a>
      <a href="#services">Services</a>
      <a href="#john-allson">Technology advisor</a>
      <a href="#contact">Contact</a>
    </div>
  </footer>;
}
