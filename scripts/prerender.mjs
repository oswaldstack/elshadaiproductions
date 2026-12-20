import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

function inject(template, renderer, path, dev = false) {
  const { head, lang, html } = renderer.renderPage(path);
  if (!template.includes('<div id="root"></div>')) throw new Error('Missing root in HTML template');
  if (path !== '/') {
    // Only the interactive homepage hydrates. All guides work as static HTML.
    template = template.replace(/<script\b[^>]*type="module"[^>]*><\/script>/g, '')
      .replace(/<link rel="modulepreload"[^>]*>/g, '');
    if (dev) template = template.replace('</head>', '<link rel="stylesheet" href="/src/components/Navbar.css"></head>');
  }
  return template.replace('lang="en-IN"', 'lang="' + lang + '"')
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
}

export default function prerender() {
  return {
    name: 'elshadai-pages',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split('?')[0];
        if (!path.endsWith('/') || req.method !== 'GET') return next();
        try {
          const renderer = await server.ssrLoadModule('/src/render.jsx');
          if (!renderer.paths.includes(path)) return next();
          let template = await readFile('index.html', 'utf8');
          if (path === '/') template = await server.transformIndexHtml(path, template);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(inject(template, renderer, path, true));
        } catch (err) {
          next(err);
        }
      });
    },
    async writeBundle({ dir }) {
      const server = await createServer({
        configFile: false, appType: 'custom', plugins: [react()],
        server: { middlewareMode: true, watch: null, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const renderer = await server.ssrLoadModule('/src/render.jsx');
        const template = await readFile(join(dir, 'index.html'), 'utf8');
        for (const path of renderer.paths) {
          const folder = join(dir, path.slice(1));
          await mkdir(folder, { recursive: true });
          await writeFile(join(folder, 'index.html'), inject(template, renderer, path));
        }
        console.log('Rendered ' + renderer.paths.length + ' HTML pages');
      } finally {
        await server.close();
      }
    },
  };
}
