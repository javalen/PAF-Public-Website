import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import { inventoryTemplate } from '../src/data/assetInventory.js';
import { maintenanceTemplate } from '../src/data/maintenanceChecklist.js';
import { indexablePaths, getSearchMetadata } from '../src/lib/searchMetadata.js';

const origin = 'https://www.predictaf.com';
const failures = [];
async function check(label, action) {
  try { await action(); console.log('PASS ' + label); }
  catch (error) { failures.push(label); console.error('FAIL ' + label + ': ' + error.message); }
}
async function request(url) {
  return fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
}

// Read-only acceptance checks; requests do not submit any forms or create leads.
for (const path of indexablePaths) {
  await check('public page ' + path, async () => {
    let url = origin + path;
    let response = await request(url);
    // A provider may normalize slash variants; accept only same-site redirects.
    for (let hop = 0; [301, 302, 307, 308].includes(response.status) && hop < 3; hop++) {
      const next = new URL(response.headers.get('location'), url);
      assert.equal(next.origin, origin, 'public pages must stay on the canonical origin');
      assert.equal(next.pathname.replace(/\/$/, '') || '/', path);
      await response.body?.cancel();
      url = next.href; response = await request(url);
    }
    assert.equal(response.status, 200);
    const html = await response.text();
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/);
    assert.equal(canonical?.[1], getSearchMetadata(path).url, 'initial HTML canonical');
    assert.match(html, /<h1\b/);
    assert.ok(!/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html));
  });
}

for (const template of [inventoryTemplate, maintenanceTemplate]) await check('Excel download ' + template.path, async () => {
  const response = await request(origin + template.download);
  assert.equal(response.status, 200);
  assert.ok((response.headers.get('content-type') || '').includes('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'));
  const actual = Buffer.from(await response.arrayBuffer());
  assert.ok(actual.equals(fs.readFileSync('public' + template.download)), 'live workbook matches the verified source file');
});

for (const path of ['/missing-hosting-audit-page', '/resources/missing-hosting-audit-page', '/assets/missing-hosting-audit.js']) {
  await check('404 ' + path, async () => {
    const response = await request(origin + path);
    assert.equal(response.status, 404, 'missing URLs must not return a 200 shell');
    await response.body?.cancel();
  });
}

for (const host of ['predictaf.com', 'predictiveaf.com', 'www.predictiveaf.com']) {
  for (const scheme of ['http', 'https']) {
    await check('redirect ' + scheme + '://' + host, async () => {
      const suffix = '/resources/building-asset-inventory?utm_source=hosting-audit&probe=a%26b';
      let url = scheme + '://' + host + suffix;
      for (let hop = 0; hop < 4; hop++) {
        const response = await request(url);
        assert.ok([301, 308].includes(response.status), 'expected a permanent redirect, got ' + response.status);
        const next = new URL(response.headers.get('location'), url);
        await response.body?.cancel();
        const expected = new URL(suffix, origin);
        assert.equal(next.pathname, expected.pathname, 'redirect must retain path');
        // Render sorts query keys. Parameter values and multiplicity must survive,
        // while a harmless change in ordering is acceptable.
        assert.deepEqual([...next.searchParams].sort(), [...expected.searchParams].sort(), 'redirect must retain query values');
        if (next.origin === origin) return;
        assert.ok(['predictaf.com', 'predictiveaf.com', 'www.predictiveaf.com'].includes(next.hostname), 'unexpected redirect host');
        url = next.href;
      }
      assert.fail('canonical origin not reached within four redirects');
    });
  }
}
if (failures.length) process.exitCode = 1;
