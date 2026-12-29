import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getSearchMetadata, indexablePaths } from '../src/lib/searchMetadata.js';
import { resources } from '../src/data/resources.js';
import { solutions } from '../src/data/solutions.js';
import { inventoryTemplate, inventoryFields, inventoryFaqs } from '../src/data/assetInventory.js';
import { maintenanceTemplate, maintenanceFields, maintenanceAreas, maintenanceFaqs } from '../src/data/maintenanceChecklist.js';
import { inspectionWalkthrough, inspectionSteps, inspectionFaqs } from '../src/data/inspectionWalkthrough.js';
import { guideDetails, guideSources, GUIDE_UPDATED_ON } from '../src/data/guideDetails.js';
import { escapeHtml, resourceHtml } from '../src/lib/resourceHtml.js';
import { getAcquisition, trackAiReferral, trackConfirmedConversion } from '../src/lib/aiReferrals.js';

test('every sitemap page contains its own content, canonical, metadata and valid JSON-LD without JavaScript', () => {
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  const titles = new Set();
  for (const path of indexablePaths) {
    const html = fs.readFileSync('dist' + (path === '/' ? '' : path) + '/index.html', 'utf8');
    const page = getSearchMetadata(path);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, path + ' primary heading');
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, path);
    assert.ok(html.includes(`href="${page.url}"`), path + ' canonical');
    assert.ok(sitemap.includes('<loc>' + page.url + '</loc>'), path + ' sitemap');
    assert.ok(html.includes('max-image-preview:large'), path);
    assert.ok(!html.includes('noindex'), path);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title), path + ' unique title');
    titles.add(title);
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    assert.ok(schemas.some(schema => schema['@id'] === page.url + '#page'), path + ' page schema');
    for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) {
      assert.ok(fs.existsSync('dist' + match[1]), path + ' asset ' + match[1]);
    }
    assert.ok(!html.includes('/src/'), path + ' no development assets');
  }
  const home = fs.readFileSync('dist/index.html', 'utf8');
  // The static generation pass must retain ownership proofs in initial HTML.
  const source = fs.readFileSync('index.html', 'utf8');
  for (const name of ['google-site-verification', 'msvalidate.01']) {
    const tag = source.match(new RegExp('<meta name="' + name.replace('.', '\\.') + '"[^>]+>'))?.[0];
    assert.ok(tag && home.includes(tag), name + ' verification survives the build');
  }
  for (const text of ['CMMS and Reserve Studies belong', 'System-level Reserve Study', 'Facility-level Reserve Study', 'Recommendations your team can review']) assert.ok(home.includes(text), text);
  for (const article of resources) {
    const html = fs.readFileSync(`dist/resources/${article.slug}/index.html`, 'utf8');
    assert.ok(html.includes(article.sections[0][0]), article.slug + ' article body');
    const description = getSearchMetadata('/resources/' + article.slug).description;
    assert.equal(description, article.metaDescription);
    assert.ok(description.length >= 100 && description.length <= 160, article.slug + ' concise search description');
  }
});

test('utility, unknown and dynamic routes are excluded from indexing; trailing slash metadata agrees', () => {
  for (const path of ['/login', '/register', '/pages/logos', '/pricing/quote/private-id', '/news-letter/view/example', '/missing', '/resources/missing']) assert.equal(getSearchMetadata(path).noindex, true, path);
  assert.deepEqual(getSearchMetadata('/pilot/'), getSearchMetadata('/pilot'));
  for (const file of ['dist/spa.html', 'dist/404.html', 'dist/register/index.html', 'dist/login/index.html']) assert.ok(fs.readFileSync(file, 'utf8').includes('noindex, follow'), file);
});

test('About page explains evidence and human review, has organization schema and is linked from public content', () => {
  const html = fs.readFileSync('dist/about/index.html', 'utf8');
  for (const text of ['Keep the evidence with the asset', 'Review the system outlook', 'See the facility impact', 'Approve and preserve the explanation', 'Where human review is required', 'Evidence and asset identity', 'Condition and replacement assumptions', 'Funding and official plan changes', 'Requirements and professional scope', 'where configured policy allows']) assert.ok(html.includes(text), text);
  for (const href of ['/hoa-maintenance', '/reserve-planning', '/resources/building-asset-inventory', '/resources/inspection-work-orders', '/resources/capital-planning-guide', '/explore-demo', '/pilot', '/#pricing', '/register', '/privacy']) assert.ok(html.includes('href="' + href + '"'), href);
  const page = getSearchMetadata('/about');
  assert.equal(page.schema['@type'], 'AboutPage');
  assert.deepEqual(page.schema.about, { '@id': 'https://www.predictaf.com/#organization' });
  assert.deepEqual(getSearchMetadata('/about/'), page);
  assert.equal(page.breadcrumbs.itemListElement.at(-1).name, 'About');
  for (const path of ['/', '/hoa-maintenance', '/reserve-planning', '/resources', '/resources/capital-planning-guide']) assert.ok(fs.readFileSync('dist' + (path === '/' ? '' : path) + '/index.html', 'utf8').includes('href="/about"'), path + ' About discovery link');
});

test('every guide renders its own example, checklist, cited sources and product links before JavaScript', () => {
  assert.deepEqual(Object.keys(guideDetails).sort(), resources.map(article => article.slug).sort());
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  for (const article of resources) {
    const details = guideDetails[article.slug];
    const html = fs.readFileSync('dist/resources/' + article.slug + '/index.html', 'utf8');
    assert.ok(html.includes(escapeHtml(details.example)));
    assert.equal(details.checklist.length, 5);
    for (const item of details.checklist) assert.ok(html.includes('<li>' + escapeHtml(item) + '</li>'), article.slug + ' checklist');
    for (const anchor of ['practical-example', 'checklist', 'sources']) {
      assert.ok(html.includes('id="' + anchor + '"'));
      assert.ok(html.includes('href="#' + anchor + '"'));
    }
    for (const path of ['/hoa-maintenance', '/reserve-planning', '/explore-demo', '/pilot', '/#pricing', '/register']) assert.ok(html.includes('href="' + path + '"'), article.slug + ' destination ' + path);
    for (const key of details.sources) {
      const source = guideSources[key];
      assert.ok(source, article.slug + ' valid citation');
      assert.equal(new URL(source.url).protocol, 'https:');
      assert.ok(html.includes('href="' + escapeHtml(source.url) + '"'));
      assert.ok(html.includes(escapeHtml(source.context)));
    }
    const schema = getSearchMetadata('/resources/' + article.slug).schema;
    const title = getSearchMetadata('/resources/' + article.slug).title;
    assert.equal(title, details.searchTitle + ' | Predictaf');
    assert.ok(title.length < 70, article.slug + ' concise title');
    assert.ok(html.includes('<h1>' + escapeHtml(article.title) + '</h1>'), article.slug + ' full visible heading retained');
    assert.equal(schema.dateModified, GUIDE_UPDATED_ON);
    assert.deepEqual(schema.citation, details.sources.map(key => guideSources[key].url));
    assert.ok(html.includes('<time datetime="' + GUIDE_UPDATED_ON + '">'));
    assert.ok(sitemap.includes('<loc>https://www.predictaf.com/resources/' + article.slug + '</loc><lastmod>' + GUIDE_UPDATED_ON + '</lastmod>'));
  }
  const html = resourceHtml({ ...resources[0], title: '<script>test</script>' });
  assert.ok(html.includes('&lt;script&gt;test&lt;/script&gt;'));
  assert.ok(!html.includes('<script>test</script>'));
});

test('solution pages expose their workflows, guide links and existing conversion destinations in initial HTML', () => {
  const home = fs.readFileSync('dist/index.html', 'utf8');
  for (const [path, page] of Object.entries(solutions)) {
    const html = fs.readFileSync('dist' + path + '/index.html', 'utf8');
    assert.ok(home.includes('href="' + path + '"'), path + ' discoverable from home');
    assert.deepEqual(getSearchMetadata(path + '/'), getSearchMetadata(path));
    for (const [heading] of page.steps) assert.ok(html.includes(heading), heading);
    for (const destination of ['/explore-demo', ...(page.showPilot === false ? [] : ['/pilot']), '/#pricing', '/register', page.related]) assert.ok(html.includes('href="' + destination + '"'), destination);
    assert.equal(getSearchMetadata(path).breadcrumbs.itemListElement.at(-1).name, page.breadcrumbLabel);
    for (const slug of page.guides) {
      assert.ok(resources.some(item => item.slug === slug), slug + ' valid guide');
      assert.ok(html.includes('href="/resources/' + slug + '"'), slug);
      assert.ok(fs.readFileSync('dist/resources/' + slug + '/index.html', 'utf8').includes('href="' + path + '"'), slug + ' links back');
    }
  }
});

test('asset inventory template exposes a real download, field guidance and reciprocal guide and conversion links', () => {
  const html = fs.readFileSync('dist' + inventoryTemplate.path + '/index.html', 'utf8');
  const download = fs.readFileSync('dist' + inventoryTemplate.download);
  assert.equal(download.subarray(0, 4).toString('hex'), '504b0304', 'download is an XLSX ZIP rather than an HTML shell');
  assert.ok(download.equals(fs.readFileSync('public' + inventoryTemplate.download)), 'published workbook matches approved file');
  assert.ok(html.includes('href="' + inventoryTemplate.download + '" download=""'));
  assert.ok(!html.includes('<form'), 'download remains ungated');
  for (const [label, definition] of inventoryFields) {
    assert.ok(html.includes(escapeHtml(label)), label);
    assert.ok(html.includes(escapeHtml(definition)), label + ' definition');
  }
  for (const [question, answer] of inventoryFaqs) {
    assert.ok(html.includes(escapeHtml(question)));
    assert.ok(html.includes(escapeHtml(answer)));
  }
  for (const href of ['/explore-demo', '/register', '/reserve-planning']) assert.ok(html.includes('href="' + href + '"'));
  for (const slug of inventoryTemplate.guides) {
    assert.ok(html.includes('href="/resources/' + slug + '"'));
    assert.ok(fs.readFileSync('dist/resources/' + slug + '/index.html', 'utf8').includes('href="' + inventoryTemplate.path + '"'));
  }
  for (const p of ['/', '/resources', ...Object.keys(solutions)]) assert.ok(fs.readFileSync('dist' + (p === '/' ? '' : p) + '/index.html', 'utf8').includes('href="' + inventoryTemplate.path + '"'), p + ' discovery');
  const page = getSearchMetadata(inventoryTemplate.path);
  assert.equal(page.schema.mainEntity.encoding.contentUrl, 'https://www.predictaf.com' + inventoryTemplate.download);
  assert.deepEqual(page.breadcrumbs.itemListElement.map(item => item.name), ['Home', 'Resources', 'Asset inventory template']);
  assert.deepEqual(page, getSearchMetadata(inventoryTemplate.path + '/'));
});

test('maintenance checklist has a real workbook, review areas, sources and reciprocal guide and conversion links', () => {
  const html = fs.readFileSync('dist' + maintenanceTemplate.path + '/index.html', 'utf8');
  const workbook = fs.readFileSync('dist' + maintenanceTemplate.download);
  assert.equal(workbook.subarray(0, 4).toString('hex'), '504b0304');
  assert.ok(workbook.equals(fs.readFileSync('public' + maintenanceTemplate.download)));
  assert.ok(html.includes('href="' + maintenanceTemplate.download + '" download=""'));
  assert.ok(!html.includes('<form'));
  for (const [label, definition] of maintenanceFields) {
    assert.ok(html.includes(escapeHtml(label)), label);
    assert.ok(html.includes(escapeHtml(definition)), label + ' definition');
  }
  for (const row of maintenanceAreas) for (const text of row) assert.ok(html.includes(escapeHtml(text)));
  for (const [question, answer] of maintenanceFaqs) {
    assert.ok(html.includes(escapeHtml(question)));
    assert.ok(html.includes(escapeHtml(answer)));
  }
  for (const key of ['doe', 'epa']) assert.ok(html.includes('href="' + escapeHtml(guideSources[key].url) + '"'));
  for (const href of ['/explore-demo', '/register', '/asset-inventory-template', '/multifamily-cmms']) assert.ok(html.includes('href="' + href + '"'));
  for (const slug of maintenanceTemplate.guides) {
    assert.ok(html.includes('href="/resources/' + slug + '"'));
    assert.ok(fs.readFileSync('dist/resources/' + slug + '/index.html', 'utf8').includes('href="' + maintenanceTemplate.path + '"'));
  }
  for (const p of ['/', '/resources', inventoryTemplate.path, ...Object.keys(solutions)]) assert.ok(fs.readFileSync('dist' + (p === '/' ? '' : p) + '/index.html', 'utf8').includes('href="' + maintenanceTemplate.path + '"'), p + ' discovery');
  const page = getSearchMetadata(maintenanceTemplate.path);
  assert.equal(page.schema.mainEntity.encoding.contentUrl, 'https://www.predictaf.com' + maintenanceTemplate.download);
  assert.deepEqual(page.breadcrumbs.itemListElement.map(item => item.name), ['Home', 'Resources', 'Preventive maintenance checklist']);
  assert.deepEqual(page, getSearchMetadata(maintenanceTemplate.path + '/'));
});

test('inspection walkthrough exposes every handoff without JavaScript and connects guides, templates and conversion flows', () => {
  const html = fs.readFileSync('dist' + inspectionWalkthrough.path + '/index.html', 'utf8');
  for (const step of inspectionSteps) {
    for (const value of [step.title, step.owner, step.action, step.product, step.handoff]) assert.ok(html.includes(escapeHtml(value)), step.id + ' complete workflow');
    assert.ok(html.includes('id="step-' + step.id + '"'));
  }
  for (const [question, answer] of inspectionFaqs) {
    assert.ok(html.includes(escapeHtml(question)));
    assert.ok(html.includes(escapeHtml(answer)));
  }
  assert.ok(html.includes('rather than a live product screen'));
  assert.ok(!html.includes('<form'));
  for (const href of ['/explore-demo', '/register', inventoryTemplate.path, maintenanceTemplate.path, '/reserve-planning']) assert.ok(html.includes('href="' + href + '"'));
  for (const slug of inspectionWalkthrough.guides) {
    assert.ok(html.includes('href="/resources/' + slug + '"'));
    assert.ok(fs.readFileSync('dist/resources/' + slug + '/index.html', 'utf8').includes('href="' + inspectionWalkthrough.path + '"'));
  }
  for (const p of ['/', '/resources', inventoryTemplate.path, maintenanceTemplate.path, ...Object.keys(solutions)]) assert.ok(fs.readFileSync('dist' + (p === '/' ? '' : p) + '/index.html', 'utf8').includes('href="' + inspectionWalkthrough.path + '"'), p + ' discovery');
  const page = getSearchMetadata(inspectionWalkthrough.path);
  assert.deepEqual(page.breadcrumbs.itemListElement.map(item => item.name), ['Home', 'Resources', 'Inspection to work order']);
  assert.deepEqual(page, getSearchMetadata(inspectionWalkthrough.path + '/'));
});

test('acquisition persists into confirmed conversions without contact data; Bing is not labeled AI', () => {
  const events = [];
  const storage = new Map();
  globalThis.window = { location: { pathname: '/resources/building-asset-inventory' }, sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }, gtag: (...args) => events.push(args) };
  globalThis.document = { referrer: 'https://chatgpt.com/?private=query' };
  try {
    trackAiReferral();
    assert.equal(events[0][1], 'ai_referral');
    window.location.pathname = '/pilot';
    document.referrer = 'https://www.predictaf.com/';
    trackConfirmedConversion('pilot_interest');
    assert.deepEqual(events[1], ['event', 'generate_lead', { landing_path: '/resources/building-asset-inventory', referral_source: 'ChatGPT', acquisition_channel: 'AI referral', ai_source: 'ChatGPT', lead_type: 'pilot_interest', conversion_path: '/pilot' }]);
    trackConfirmedConversion('trial_registration');
    assert.equal(events[2][1], 'sign_up');
    trackConfirmedConversion('calendar_click');
    assert.equal(events.length, 3);
    storage.clear(); events.length = 0;
    document.referrer = 'https://www.bing.com/search?q=private';
    trackAiReferral();
    assert.equal(events.length, 0);
    assert.equal(getAcquisition().referral_source, 'Bing');
    storage.clear();
    window.location.pathname = '/pricing/quote/private-id';
    assert.equal(getAcquisition().landing_path, '/other');
    window.sessionStorage.getItem = () => { throw new Error('blocked'); };
    window.sessionStorage.setItem = () => { throw new Error('blocked'); };
    window.gtag = () => { throw new Error('blocked'); };
    assert.doesNotThrow(() => trackConfirmedConversion('demo_request'));
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});

test('all four conversions preserve organic and AI attribution; paid and campaign traffic stays separate', () => {
  const events = [];
  const storage = new Map();
  globalThis.window = { location: { pathname: '/resources', search: '' }, sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }, gtag: (...args) => events.push(args) };
  globalThis.document = { referrer: '' };
  try {
    for (const [referrer, search, source, channel] of [
      ['https://www.google.com/search?q=private', '', 'Google', 'Organic search'],
      ['https://www.bing.com/search?q=private', '', 'Bing', 'Organic search'],
      ['https://chatgpt.com/', '', 'ChatGPT', 'AI referral'],
      ['', '?utm_source=chatgpt.com', 'ChatGPT', 'AI referral'],
      ['', '?utm_source=perplexity&utm_medium=referral', 'Perplexity', 'AI referral'],
      ['https://www.google.com/', '?gclid=private', 'Google', 'Paid'],
      ['', '?utm_source=bing&utm_medium=cpc', 'Bing', 'Paid'],
      ['https://www.google.com/', '?utm_source=google&utm_medium=email', 'Google', 'Other campaign'],
      ['', '?utm_source=private-person@example.com&utm_medium=email', 'Other referral', 'Other campaign'],
    ]) {
      storage.clear(); events.length = 0;
      window.location = { pathname: '/resources', search };
      document.referrer = referrer;
      const acquisition = getAcquisition();
      assert.equal(acquisition.referral_source, source);
      assert.equal(acquisition.acquisition_channel, channel);
      window.location = { pathname: '/register', search: '?email=private-person@example.com' };
      document.referrer = 'https://www.predictaf.com/resources';
      for (const type of ['demo_request', 'pilot_interest', 'pricing_request', 'trial_registration']) trackConfirmedConversion(type);
      assert.equal(events.length, 4);
      for (const [index, event] of events.entries()) {
        assert.equal(event[1], index === 3 ? 'sign_up' : 'generate_lead');
        assert.equal(event[2].acquisition_channel, channel);
        assert.equal(event[2].landing_path, '/resources');
        assert.equal(event[2].conversion_path, '/register');
        assert.ok(!JSON.stringify(event).includes('private'));
      }
    }
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
