import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { Guide, Watch } from './Guide';
import { SITE_INFO as site, TEAM, PROJECTS, FAQS } from './data/siteData';
import { film, guides } from './data/guides';

const home = {
  path: '/', lang: 'en',
  title: 'Gospel Music & Video Direction in Tamil Nadu | Elshadai Productions',
  description: 'Elshadai Productions in Thoothukudi directs Tamil and English gospel music, films Christian music videos and streams church services. Watch our work and get a quote.',
  image: '/images/crew/founder.webp',
};

const pages = [home, ...guides, film];
export const paths = pages.map(page => page.path);
const absolute = path => new URL(path, site.url).href;
const ref = path => ({ '@id': absolute(path) });
const studio = ref('/#organization');
const website = ref('/#website');
const founder = TEAM.find(member => member.id === 'john-praison');

function person(member) {
  const affiliations = [studio];
  if (member.startup) affiliations.push({ '@type': 'Organization', ...member.startup });
  return {
    '@type': 'Person', ...ref('/#' + member.id), name: member.name,
    jobTitle: member.role, affiliation: affiliations, image: absolute(member.image),
    url: member.portfolio || absolute('/#' + member.id), sameAs: member.link ? [member.link] : undefined,
  };
}

function serviceData(guide) {
  return {
    '@type': 'Service', ...ref(guide.path + '#service'), name: guide.heading,
    url: absolute(guide.path), description: guide.lead, provider: studio,
    serviceType: guide.service.heading, areaServed: 'Tamil Nadu',
  };
}

function structuredData(page) {
  const url = absolute(page.path);
  const document = {
    '@type': 'WebPage', ...ref(page.path + '#webpage'), url, name: page.title,
    description: page.description, inLanguage: page.lang + '-IN', isPartOf: website,
    publisher: studio, primaryImageOfPage: { '@type': 'ImageObject', url: absolute(page.image) },
  };
  const graph = [
    {
      '@type': 'LocalBusiness', ...studio, name: site.name, url: absolute('/'),
      email: site.email, telephone: site.phoneHref.slice(4), image: absolute(home.image),
      sameAs: site.socials.map(item => item.url), founder: ref('/#' + founder.id),
      address: { '@type': 'PostalAddress', addressLocality: 'Thoothukudi', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
      areaServed: site.serviceAreas.filter(area => area !== 'Remote Worldwide'),
    },
    { '@type': 'WebSite', ...website, name: site.name, url: absolute('/'), publisher: studio, inLanguage: ['ta-IN', 'en-IN'] },
    document,
  ];
  if (page === home) {
    document.mainEntity = studio;
    graph.push(...TEAM.map(person), ...guides.filter(g => g.lang === 'en').map(serviceData),
      {
        '@type': 'ItemList', ...ref('/#projects'), name: 'Selected work',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem', position: i + 1, name: p.title, url: p.path ? absolute(p.path) : p.link,
        })),
      },
      ...FAQS.map(item => ({
        '@type': 'Question', name: item.question, isPartOf: ref('/#webpage'),
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    );
  } else {
    document.breadcrumb = ref(page.path + '#breadcrumb');
    graph.push(person(founder), {
      '@type': 'BreadcrumbList', ...document.breadcrumb,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: page.heading, item: url },
      ],
    });
    if (page.service) {
      document.mainEntity = ref(page.path + '#service');
      graph.push(serviceData(page));
    } else {
      document.mainEntity = ref(page.path + '#video');
      graph.push({
        '@type': 'VideoObject', ...document.mainEntity,
        name: film.heading + ' | ' + film.recordedTitle + ' | Subha Jean',
        description: film.description, thumbnailUrl: film.image, uploadDate: film.uploadDate,
        embedUrl: film.embed, sameAs: film.link, inLanguage: 'ta', productionCompany: studio,
      });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function metadata(page) {
  const url = absolute(page.path);
  const image = absolute(page.image);
  const lang = page.lang + '_IN';
  return <>
    <title>{page.title}</title>
    <meta name="description" content={page.description}/>
    <link rel="canonical" href={url}/>
    {page.service && <>
      <link rel="alternate" hrefLang="en" href={absolute(page.service.path)}/>
      <link rel="alternate" hrefLang="ta" href={absolute('/ta' + page.service.path)}/>
      <link rel="alternate" hrefLang="x-default" href={absolute(page.service.path)}/>
      <meta property="og:locale:alternate" content={page.lang === 'ta' ? 'en_IN' : 'ta_IN'}/>
    </>}
    <meta property="og:locale" content={lang}/>
    <meta property="og:type" content={page === film ? 'video.other' : 'website'}/>
    <meta property="og:site_name" content={site.name}/>
    <meta property="og:url" content={url}/>
    <meta property="og:title" content={page.title}/>
    <meta property="og:description" content={page.description}/>
    <meta property="og:image" content={image}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={page.title}/>
    <meta name="twitter:description" content={page.description}/>
    <meta name="twitter:image" content={image}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(page)).replaceAll('<', '\\u003c') }} />
  </>;
}

export function renderPage(path) {
  const page = pages.find(p => p.path === path);
  if (!page) throw new Error('Unknown page ' + path);
  const html = page === home ? renderToString(<App/>) :
    renderToStaticMarkup(page === film ? <Watch/> : <Guide page={page}/>);
  const preloads = html.match(/^(?:<link rel="preload"[^>]*>)*/)[0];
  return {
    lang: page.lang + '-IN',
    head: renderToStaticMarkup(metadata(page)) + preloads,
    html: html.slice(preloads.length),
  };
}
