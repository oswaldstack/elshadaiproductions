import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_INFO as site } from '../src/data/siteData.js';
import { guides, film } from '../src/data/guides.js';

const read = file => readFileSync(join('dist', file), 'utf8');
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
const paths = ['/', ...guides.map(g => g.path), film.path];
const files = readdirSync('dist', { recursive: true }).map(f => f.replaceAll('\\', '/'));
const pages = new Map(paths.map(path => [path, read(path.slice(1) + 'index.html')]));
const titles = new Set();
const summaries = new Set();
const find = (s, pattern) => [...s.matchAll(pattern)].map(match => match[1]);
const ids = html => find(html, / id="([^"]+)"/g);
const urls = paths.map(path => site.url + path);
assert.deepEqual(find(sitemap, /<loc>([^<]+)<\/loc>/g).sort(), urls.sort());
assert.deepEqual(files.filter(f => f.endsWith('index.html')).sort(), paths.map(p => p.slice(1) + 'index.html').sort());
assert.match(robots, /User-agent: \*\s+Allow: \//);
assert(robots.includes('Sitemap: ' + site.url + '/sitemap.xml'));
assert(!/Disallow:\s*\//i.test(robots));
for (const pattern of find(read('.htaccess'), /<FilesMatch "([^"]+)"/gi)) {
  for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt', 'index.html']) assert(!new RegExp(pattern).test(file), file);
}
for (const url of find(sitemap, /<image:loc>([^<]+)</g)) assert(existsSync('dist' + new URL(url).pathname), url);

for (const [path, html] of pages) {
  const url = site.url + path;
  const body = html.split('<body>')[1];
  assert(body.includes('<main') && body.includes('</main>'), path);
  assert.equal(find(body, /(<h1\b)/g).length, 1, path);
  assert.equal(ids(html).length, new Set(ids(html)).size, path + ' duplicate IDs');
  assert(!html.includes('\uFFFD') && !html.includes('???'), path + ' encoding');
  assert(!html.includes('noindex') && !html.includes(site.web3formsKey), path);
  assert.deepEqual(find(html, /<link rel="canonical" href="([^"]+)"/g), [url], path);
  assert(html.includes('property="og:url" content="' + url + '"'), path);
  assert(html.includes('name="twitter:card" content="summary_large_image"'), path);
  assert(html.includes('rel="stylesheet"') && html.includes('href="/assets/'), path);
  const title = find(html, /<title>([^<]+)<\/title>/g);
  const summary = find(html, /name="description" content="([^"]+)"/g);
  assert.equal(title.length, 1, path);
  assert.equal(summary.length, 1, path);
  titles.add(title[0]);
  summaries.add(summary[0]);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])['@graph'];
  const entity = type => graph.find(node => node['@type'] === type);
  assert.equal(entity('WebPage').url, url);
  assert.equal(entity('LocalBusiness').founder['@id'], site.url + '/#john-praison');
  assert.equal(entity('LocalBusiness').telephone, site.phoneHref.slice(4));
  assert.equal(html.includes('type="module"'), path === '/', path);
  if (path === '/') {
    const advisor = graph.find(node => node.name === 'John Allson');
    assert.equal(advisor.jobTitle, 'Technology Advisor');
    assert.equal(advisor.url, 'https://johnallson.onrender.com/');
    assert(advisor.affiliation.some(org => org.url === 'https://oswaldstack.com/'));
    assert(body.includes(advisor.url) && body.includes('https://oswaldstack.com/'));
    assert(body.includes('John Praison') && body.includes('John Allson') && body.includes('Technology Advisor'));
    assert(body.includes('/images/crew/founder.webp') && body.includes('fetchPriority="high"'));
    for (const route of paths.slice(1)) assert(body.includes('href="' + route + '"'), route);
  } else if (path === film.path) {
    const video = entity('VideoObject');
    assert(video.uploadDate && video.thumbnailUrl && body.includes('src="' + video.embedUrl + '"'));
    for (const item of [video.embedUrl, video.uploadDate, video.thumbnailUrl]) assert(sitemap.includes(item));
  } else {
    const guide = guides.find(g => g.path === path);
    assert(html.includes('lang="' + guide.lang + '-IN"'));
    assert.equal(entity('Service').name, guide.heading);
    assert(body.includes(guide.heading) && body.includes('?service=' + guide.service.id + '#contact'));
    for (const lang of ['en', 'ta', 'x-default']) {
      const other = (lang === 'ta' ? '/ta' : '') + guide.service.path;
      assert(html.toLowerCase().includes('hreflang="' + lang + '" href="' + site.url + other + '"'), path + ' ' + lang);
      if (other !== path) assert(body.includes('href="' + other + '"'));
    }
  }
  for (const link of find(html, / (?:href|src)="([^"]+)"/g)) {
    const target = new URL(link, url);
    if (target.origin !== site.url) continue;
    if (target.pathname.endsWith('/')) {
      assert(pages.has(target.pathname), link);
      if (target.hash) assert(ids(pages.get(target.pathname)).includes(target.hash.slice(1)), path + ' ' + link);
    } else assert(existsSync('dist' + decodeURIComponent(target.pathname)), path + ' ' + link);
  }
}
assert.equal(titles.size, paths.length);
assert.equal(summaries.size, paths.length);
console.log('SEO checks passed for ' + paths.length + ' pages, language pairs, internal links, assets, schema, sitemap and robots.');
