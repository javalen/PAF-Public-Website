import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { gzipSync } from 'node:zlib';

test('generated entry pages stay within CSS budgets and preload only their route code and two critical fonts', () => {
  const manifest = JSON.parse(fs.readFileSync('dist/.vite/manifest.json', 'utf8'));
  for (const [path, name, budget] of [['/', 'Home', 135000], ['/explore-demo', 'ExploreDemo', 95000], ['/pilot', 'Pilot', 100000], ['/register', 'Register', 90000]]) {
    const html = fs.readFileSync('dist' + (path === '/' ? '' : path) + '/index.html', 'utf8');
    const styles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(match => match[1]);
    const css = styles.map(file => fs.readFileSync('dist' + file, 'utf8')).join('');
    assert.ok(Buffer.byteLength(css) < budget, path + ' CSS budget');
    assert.equal((css.match(/@font-face/g) || []).length, 7);
    assert.ok(!css.includes('cyrillic') && !css.includes('greek'));
    const fonts = [...html.matchAll(/<link[^>]*rel="preload"[^>]*as="font"[^>]*href="([^"]+)"/g)].map(match => match[1]);
    assert.equal(fonts.length, 2, path + ' critical fonts');
    for (const file of fonts) assert.ok(fs.existsSync('dist' + file));
    assert.ok(html.includes('href="/' + manifest['src/pages/' + name + '.jsx'].file + '"'), path + ' route preload');
    assert.ok(!styles.some(file => /Pilot-|ExploreDemo-/.test(file) && !file.includes(name + '-')), path + ' no unrelated CSS');
    assert.ok(html.includes('/deferred-clarity.js'));
    assert.ok(html.includes('G-JFQD5BLRD5'), 'existing GA4 retained');
  }
  assert.ok(gzipSync(fs.readFileSync('dist/' + manifest['src/pages/Register.jsx'].file)).length < 35000, 'registration entry budget');
  assert.ok(manifest['src/pages/Register.jsx'].dynamicImports.some(key => key.includes('react-google-places-autocomplete')), 'address search remains a later-step chunk');
  for (const size of [640, 1024, 1774]) assert.ok(fs.statSync('dist/reserve-operations-story-' + size + '.webp').size < 120000);
  const home = fs.readFileSync('dist/index.html', 'utf8');
  const pilot = fs.readFileSync('dist/pilot/index.html', 'utf8');
  assert.match(home, /<picture><source[^>]*image\/webp/);
  assert.ok(home.includes('<!--$-->') && home.includes('<!--/$-->'), 'generated Suspense boundary supports public-page hydration');
  assert.match(home, /width="1774" height="887"[^>]*loading="lazy"/);
  assert.match(pilot, /width="1774" height="887"[^>]*loading="eager"[^>]*fetchPriority="high"/i);
});

test('Clarity waits until after load or interaction, preserves queued attribution, and starts only once', () => {
  const source = fs.readFileSync('public/deferred-clarity.js', 'utf8');
  for (const mode of ['idle', 'interaction', 'fallback']) {
    const listeners = new Map();
    const timers = [];
    const idle = [];
    const scripts = [];
    const clarity = () => {};
    clarity.q = [['set', 'ai_source', 'ChatGPT']];
    const window = {
      clarity,
      addEventListener: (event, callback) => listeners.set(event, callback),
      removeEventListener: event => listeners.delete(event),
      setTimeout: callback => timers.push(callback),
      ...(mode === 'fallback' ? {} : { requestIdleCallback: callback => idle.push(callback) }),
    };
    vm.runInNewContext(source, { window, document: { readyState: 'loading', createElement: () => ({}), head: { appendChild: script => scripts.push(script) } } });
    assert.equal(scripts.length, 0, 'nothing loads during parsing');
    const interaction = listeners.get('pointerdown');
    if (mode === 'interaction') interaction();
    listeners.get('load')();
    assert.equal(timers.length, 1);
    timers[0]();
    if (idle.length) idle[0]();
    interaction();
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://www.clarity.ms/tag/xbrila65yw');
    assert.equal(window.clarity, clarity);
    assert.deepEqual(window.clarity.q, [['set', 'ai_source', 'ChatGPT']]);
  }
});
