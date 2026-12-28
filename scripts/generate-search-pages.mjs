import fs from 'node:fs';
import { build } from 'vite';
import { createRenderHostingConfig } from './render-routing.mjs';
import { pageAssets } from './page-assets.mjs';
import react from '@vitejs/plugin-react';
import { SITE } from '../src/data/resources.js';
import { guideDetails, GUIDE_UPDATED_ON } from '../src/data/guideDetails.js';
import { escapeHtml } from '../src/lib/resourceHtml.js';
import { getSearchMetadata, indexablePaths } from '../src/lib/searchMetadata.js';

// SSR assets use the same hashes as the client build; the temporary server bundle
// stays outside dist and must never be deployed (it can contain server build env).
await build({
  configFile: false,
  plugins: [react()],
  ssr: { noExternal: ['@mui/material', '@mui/icons-material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  build: { ssr: 'src/entry-search.jsx', outDir: 'dist-ssr', copyPublicDir: false, minify: false },
});
const { render } = await import('../dist-ssr/entry-search.js');
const template = fs.readFileSync('dist/index.html', 'utf8');
const manifest = JSON.parse(fs.readFileSync('dist/.vite/manifest.json', 'utf8'));
const criticalFonts = ['roboto-latin-400-normal-', 'funnel-display-latin-400-normal-'].map(prefix => {
  const file = fs.readdirSync('dist/assets').find(name => name.startsWith(prefix) && name.endsWith('.woff2'));
  if (!file) throw new Error('Missing critical font: ' + prefix);
  return '/assets/' + file;
});
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const organization = {
  '@context': 'https://schema.org', '@type': 'Organization',
  '@id': SITE + '/#organization', name: 'Predictaf', url: SITE + '/',
  logo: SITE + '/predictaf.svg',
  description: 'Preventive maintenance and facility management software connecting building assets, inspections, work orders, and service history with system and facility Reserve Studies.',
  sameAs: ['https://www.linkedin.com/company/predictaf/', 'https://www.facebook.com/predictaf', 'https://www.youtube.com/@PredictiveAF'],
};
const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: 'Predictaf', url: SITE + '/', publisher: { '@id': SITE + '/#organization' } };
const application = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Predictaf', url: SITE + '/', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, iOS, Android', description: organization.description, publisher: { '@id': organization['@id'] } };

function pageHtml(path, body) {
  const page = getSearchMetadata(path);
  const schemas = [organization, website, ...(path === '/' ? [application] : [])];
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/g, '')
    .replace(/<meta\b[^>]*(?:name="(?:description|keywords|robots|twitter:[^"]+)"|property="(?:og|twitter):[^"]+")[^>]*>/g, '')
    .replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '');
  const e = escapeHtml;
  const head = `<title>${e(page.title)}</title><link rel="canonical" href="${e(page.url)}"/>
<meta name="description" content="${e(page.description)}"/>
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}"/>
<meta property="og:type" content="${page.ogType}"/><meta property="og:site_name" content="Predictaf"/>
<meta property="og:title" content="${e(page.title)}"/><meta property="og:description" content="${e(page.description)}"/><meta property="og:url" content="${e(page.url)}"/>
<meta property="og:image" content="${SITE}/reserve-operations-story.jpg"/>
<meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${e(page.title)}"/><meta name="twitter:description" content="${e(page.description)}"/><meta name="twitter:url" content="${e(page.url)}"/><meta name="twitter:image" content="${SITE}/reserve-operations-story.jpg"/>
${schemas.map(schema => `<script type="application/ld+json">${json(schema)}</script>`).join('')}
${page.noindex ? '' : `<script id="page-schema" type="application/ld+json">${json(page.schema)}</script>`}
${page.breadcrumbs ? `<script id="breadcrumb-schema" type="application/ld+json">${json(page.breadcrumbs)}</script>` : ''}`;
  const assets = pageAssets(manifest, path);
  const styles = assets.styles.filter(file => !html.includes('/' + file)).map(file => `<link rel="stylesheet" href="/${file}"/>`).join('');
  const preload = criticalFonts.map(file => `<link rel="preload" as="font" type="font/woff2" href="${file}" crossorigin/>`).join('') + (assets.entry ? `<link rel="modulepreload" href="/${assets.entry}"/>` : '');
  return html.replace('</head>', () => head + styles + preload + '</head>').replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

// Preserve a noindex shell for the host's SPA fallback. Known public routes have
// their own HTML and must be served before this file.
fs.writeFileSync('dist/spa.html', pageHtml('/not-found', ''));
for (const path of indexablePaths) {
  const dir = path === '/' ? 'dist' : 'dist' + path;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + '/index.html', pageHtml(path, render(path)));
}
for (const path of ['/login', '/register', '/pages/logos']) {
  const dir = 'dist' + path;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + '/index.html', pageHtml(path, ''));
}
fs.writeFileSync('dist/404.html', pageHtml('/not-found', '<main><h1>Page not found</h1><p><a href="/">Predictaf home</a> · <a href="/resources">Browse resources</a></p></main>'));
fs.writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + indexablePaths.map(path => '<url><loc>' + escapeHtml(SITE + path) + '</loc>' + (path.startsWith('/resources/') && guideDetails[path.slice('/resources/'.length)] ? '<lastmod>' + GUIDE_UPDATED_ON + '</lastmod>' : '') + '</url>').join('') + '</urlset>');
console.log(`Generated ${indexablePaths.length} public HTML pages, utility shells, 404, SPA fallback, and sitemap.`);

fs.mkdirSync('deployment', { recursive: true });
fs.writeFileSync('deployment/render-hosting.json', JSON.stringify(createRenderHostingConfig(), null, 2) + '\n');
