import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRenderRoutes, createRenderHostingConfig, utilityPaths, applicationPaths } from './render-routing.mjs';
import { indexablePaths } from '../src/lib/searchMetadata.js';

const routes = createRenderRoutes();
const match = path => routes.find(route => new RegExp('^' + route.source.split('/').map(part => part.startsWith(':') ? '[^/]+' : part).join('/') + '$').test(path));

test('Render routes serve each generated page and preserve only supported application deep links', () => {
  assert.equal(new Set(routes.map(route => route.source)).size, routes.length);
  for (const path of [...indexablePaths.filter(path => path !== '/'), ...utilityPaths]) {
    for (const source of [path, path + '/']) {
      const route = match(source);
      assert.equal(route?.destination, path + '/index.html', source);
      assert.ok(fs.existsSync('dist' + route.destination), source + ' destination exists');
    }
  }
  for (const path of applicationPaths) {
    const concrete = path.replace(/:[^/]+/g, 'example');
    assert.equal(match(concrete)?.destination, '/spa.html');
    assert.equal(match(concrete + '/')?.destination, '/spa.html');
  }
  for (const path of ['/missing', '/resources/missing', '/assets/missing.js', '/pricing/quote', '/pricing/quote/a/extra', '/news-letter/unknown', '/social/a/extra']) assert.equal(match(path), undefined, path);
  assert.ok(!routes.some(route => route.source.includes('*')), 'no broad catchall producing soft 404s');
  assert.ok(!routes.some(route => route.destination === '/404.html'), '404 HTML must never be a 200 rewrite destination');
});

test('generated deployment manifest matches the shared route and domain policy', () => {
  const config = createRenderHostingConfig();
  assert.deepEqual(JSON.parse(fs.readFileSync('deployment/render-hosting.json', 'utf8')), config);
  assert.equal(config.staticPublishPath, 'dist');
  assert.equal(config.domainRedirects.length, 3);
  assert.ok(config.domainRedirects.every(rule => rule.host !== 'www.predictaf.com' && rule.status === 301 && rule.preservePath && rule.preserveQuery));
});
