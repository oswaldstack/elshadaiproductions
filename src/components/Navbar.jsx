import { useState, useEffect, useRef } from 'react';
import { Arrow, Brand, Close } from './Icons';
import './Navbar.css';

const links = [
  ['home', 'Home'], ['projects', 'Our work'], ['services', 'Services'],
  ['process', 'Process'], ['about', 'About'], ['faq', 'FAQ'],
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = [...links, ['contact']].map(([id]) => document.getElementById(id));
    const update = () => {
      header.current.classList.toggle('solid', window.scrollY > 40);
      const current = sections.filter(section => section.getBoundingClientRect().top <= 120).at(-1);
      setActive(current?.id || 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      } else if (!header.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <header className={'navbar' + (open ? ' expanded' : '')} ref={header}
      onClick={event => { if (event.target.closest('a')) setOpen(false); }}>
      <div className="container nav-row">
        <Brand />
        <a href="#contact" className="pill book">Start a project <Arrow direction="out" /></a>
        <button className="menu-toggle" ref={toggle} aria-controls="navigation" aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <Close /> : <svg width="25" height="22" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 6h25M0 15h25"/></svg>}
        </button>
        <nav id="navigation" aria-label="Main">
          {links.map(([id,label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
