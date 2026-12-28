# HOA maintenance and reserve planning pages

Deployed source: `95019a2` on the existing `pafpublic` Render static site.

- `/hoa-maintenance`: HOA audience, asset/inspection/maintenance workflow,
  illustrative pool pump example, practical FAQs, pilot-led next step.
- `/reserve-planning`: maintenance evidence, system and facility views,
  illustrative roof example, professional review boundaries, demo-led next step.
- Both pages link to relevant existing guides, each other, the demo, pilot,
  homepage pricing form, and trial registration. Relevant guides link back;
  the resource hub and homepage footer expose both pages.
- The same React components render during build and in the browser. Both
  pages have individual metadata, canonical URLs, WebPage and breadcrumb
  JSON-LD, and sitemap entries. The sitemap now contains 20 public URLs.
- Added four exact Render rewrites: each clean path and trailing-slash variant
  maps to its own `/index.html`. Render confirmed the save. Other rules were
  retained; there is no broad fallback for the new paths.

Validation before deployment: production build, seven Node regression tests,
targeted ESLint and whitespace check passed. Tests verify generated content,
reciprocal guide links, supported conversion destinations, sitemap membership,
metadata, routing, and attribution. Existing conversion handlers are reused;
no production business submissions are made as part of verification.

GA4 property administration and ingestion validation remain pending Maggie's
access, as documented in [the GA4 handoff](ga4-setup-pending.md).

Live verification passed after Render reported commit `95019a2` live in deploy
`dep-dcpbnhc9v7es73el6ga0`:

- All 29 checks in `npm run verify:hosting` passed (20 public pages, three 404
  cases and six alternate-origin redirects).
- Both clean and trailing-slash solution URLs return 200 with the intended
  canonical, one H1 and all four conversion links. The sitemap has 20 URLs.
- The eight solution-to-guide relationships have reciprocal live guide links.
- Unknown nested solution URLs return real 404 responses.
- Desktop and mobile browser checks confirmed readable layouts with no
  horizontal overflow at the tested mobile size. Following the four CTA types
  reached the existing demo, pilot, pricing and trial forms. No business forms
  were submitted. The checked browser session logged no JavaScript errors.

Search engine discovery still depends on recrawling the existing submitted
sitemap; publishing does not guarantee indexing or AI citations.
