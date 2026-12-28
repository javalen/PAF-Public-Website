import fs from 'node:fs';

// Separate Render static site for predictiveaf.com. Do not publish index.html:
// actual files take precedence over Render's permanent redirect rules.
fs.mkdirSync('dist-redirect', { recursive: true });
fs.writeFileSync('dist-redirect/redirect-origin-health.txt', 'Predictaf alternate-domain redirect origin\n');
console.log('Prepared redirect-only publish directory: dist-redirect');
