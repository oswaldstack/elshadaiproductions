import { SITE_INFO as site } from './data/siteData';
import { guides, film } from './data/guides';
import { Brand, Arrow } from './components/Icons';

function PageFrame({ page, children }) {
  const ta = page.lang === 'ta';
  const alternate = page.service && guides.find(g => g.service === page.service && g !== page);
  return <div className="guide">
    <header className="container guide-bar">
      <Brand href="/" />
      {alternate ? <a className="text-link" href={alternate.path} hrefLang={alternate.lang} lang={alternate.lang}>
        {ta ? 'English' : 'தமிழ்'}<Arrow direction="out"/></a>
        : <a className="text-link" href="/#projects">All work <Arrow/></a>}
    </header>
    <main>{children}</main>
    <footer className="container guide-end">
      <nav aria-label={ta ? 'சேவைகள்' : 'Services'}>
        {guides.filter(g => g.lang === page.lang && g !== page).map(g =>
          <a key={g.path} href={g.path}>{g.heading} <Arrow direction="out"/></a>)}
      </nav>
      <div>
        <a href="/">{site.name}</a>
        <a href={site.phoneHref}>{site.phone}</a>
        <a href={'mailto:' + site.email}>{site.email}</a>
      </div>
    </footer>
  </div>;
}

export function Guide({ page }) {
  const ta = page.lang === 'ta';
  return <PageFrame page={page}>
    <div className="container guide-intro">
      <div>
        <p className="guide-label">{ta ? 'தூத்துக்குடி, தமிழ்நாடு' : 'Thoothukudi, Tamil Nadu'}</p>
        <h1>{page.heading}</h1>
        <p>{page.lead}</p>
        <div className="guide-actions">
          <a className="pill" href={'/?service=' + page.service.id + '#contact'}>{ta ? 'கட்டணம் அறிய' : 'Request a quote'} <Arrow direction="out"/></a>
          <a className="text-link" href={site.whatsappHref}>WhatsApp <Arrow direction="out"/></a>
        </div>
      </div>
      <img src={page.image} width={page.width} height={page.height} alt="" fetchPriority="high"/>
    </div>
    <div className="paper">
      <div className="container guide-details">
        {page.sections.map(([question, answer], i) => <section key={question}>
          <h2><span>0{i + 1}</span>{question}</h2><p>{answer}</p>
        </section>)}
      </div>
    </div>
    {page.credit && <a className="container guide-sample" href={film.path}>
      <img loading="lazy" width="1280" height="720" src={film.image} alt=""/>
      <div>
        <p className="guide-label">{ta ? 'பாடல் வீடியோ' : 'Watch the music video'}</p>
        <h2>{ta ? film.recordedTitle : film.heading} <Arrow direction="out"/></h2>
        <p>{page.credit}</p>
      </div>
    </a>}
  </PageFrame>;
}

export function Watch() {
  return <PageFrame page={film}>
    <div className="container film">
      <div className="film-heading">
        <h1>{film.heading} <span lang="ta">{film.recordedTitle}</span></h1>
        <p>Subha Jean · <time dateTime={film.uploadDate}>5 April 2026</time></p>
      </div>
      <iframe width="1280" height="720" src={film.embed} title="Unga Anbu by Subha Jean"
        allow="encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <div className="film-info">
        <div>
          <h2>Song credits</h2>
          <p>Subha Jean wrote and sang this Tamil Christian song. Elshadai Productions filmed the video at Zion Home in Idaiyangudi.</p>
          <a className="text-link" href={film.link}>Full credits on YouTube <Arrow direction="out"/></a>
        </div>
        <dl>{film.credits.map(([role, name]) => <div key={role}><dt>{role}</dt><dd>{name}</dd></div>)}</dl>
      </div>
    </div>
  </PageFrame>;
}
