import { indexablePaths } from '../src/lib/searchMetadata.js';

export const utilityPaths = ['/login', '/register', '/pages/logos'];
export const applicationPaths = [
  '/pricing/quote/:id',
  '/news-letter',
  '/news-letter/view/:slug',
  '/social',
  '/social/:source',
  '/linkedin',
];

// Render does not reliably map clean paths to directory index files. Match only
// real public pages; a /resources/* rewrite would turn missing guides into 200s.
export function createRenderRoutes() {
  const pages = [...indexablePaths.filter(path => path !== '/'), ...utilityPaths];
  return [
    ...pages.flatMap(path => [path, path + '/'].map(source => ({
      type: 'rewrite', source, destination: path + '/index.html',
    }))),
    ...applicationPaths.flatMap(path => [path, path + '/'].map(source => ({
      type: 'rewrite', source, destination: '/spa.html',
    }))),
  ];
}

export function createRenderHostingConfig() {
  return {
    provider: 'render',
    serviceId: 'srv-cpvpo02ju9rs73aisfc0',
    repository: 'https://github.com/javalen/PAF-Public-Website',
    branch: 'main',
    buildCommand: 'npm install; npm run build',
    staticPublishPath: 'dist',
    canonicalOrigin: 'https://www.predictaf.com',
    // Desired host policy, not Render path-route syntax. Configure at an actual
    // hostname-aware edge or a redirect-only origin after inspecting live DNS.
    domainRedirects: ['predictaf.com', 'predictiveaf.com', 'www.predictiveaf.com'].map(host => ({
      host, destinationOrigin: 'https://www.predictaf.com', status: 301,
      preservePath: true, preserveQuery: true,
    })),
    routes: createRenderRoutes(),
  };
}
