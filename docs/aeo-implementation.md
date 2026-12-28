# Search and answer discovery

The current build renders the actual React components for 18 public pages, including the homepage, pilot, demo, resource index and ten guides. It also generates consistent canonical URLs, social metadata, Organization/WebSite/page structured data, noindex utility shells, a 404 page, SPA fallback, and sitemap. Guide content remains in `src/data/resources.js`; shared route metadata is in `src/lib/searchMetadata.js`.

Deploy only the complete `dist` folder, never `dist-ssr`. The host must serve each generated directory index before using the application fallback. Unknown URLs need a genuine HTTP 404. The alternate public domain needs a permanent redirect to the existing preferred host, `www.predictaf.com`.

Existing GA4 and Clarity receive recognized AI referrals. Confirmed demo, pilot, pricing, and registration successes send lead/sign-up events with coarse session acquisition context. Bing and Google referrals are not labeled AI. Completed calendar bookings require provider confirmation; iframe interaction is insufficient.

See [phase 1 audit and rollout requirements](seo-aio-phase-1-audit.md) for production evidence, tests, analytics setup, limitations, and remaining host/account work. Production hosting changes are documented in [the Render runbook](../deployment/README.md). Google Search Console and Bing Webmaster Tools ownership verification, sitemap submissions, and live tests are documented in [webmaster setup](../deployment/webmaster-setup.md). Advertising and social profiles were not changed.
