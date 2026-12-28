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

## Google and Bing submissions

Completed December 28, 2026 using the verified `https://www.predictaf.com/`
properties in Google Search Console and Bing Webmaster Tools.

| URL | Google live test | Google request | Bing live test | Bing request |
| --- | --- | --- | --- | --- |
| `/hoa-maintenance` | Available to Google; page can be indexed | Accepted; priority crawl queue | Can be indexed; no SEO/GEO issues | Submitted successfully |
| `/reserve-planning` | Available to Google; page can be indexed | Accepted; priority crawl queue | Can be indexed; no SEO/GEO issues | Submitted successfully |

Both Google tests used the smartphone inspection tool and confirmed successful
fetch, crawling allowed, indexing allowed, the correct self-canonical URL and
one valid Breadcrumbs item. Google test times displayed 11:55:36 AM for HOA
and 11:56:19 AM for reserve planning. Bing live tests displayed 11:56 and 11:57,
respectively, with two markup types detected for each page.

Before submission, both pages were unknown/not indexed in both engines.
Live-test eligibility and accepted requests do not mean indexing is complete;
no subsequent indexed-state confirmation is claimed.

The existing sitemap was resubmitted to both engines. Google confirmed the
submission and reprocessed it with **Success, 20 discovered pages**. Bing
confirmed submission for processing; its final observed sitemap row remained
**Processing, 18 discovered URLs** from the previous crawl. The live sitemap
contains 20 URLs, as verified during deployment. Bing's count awaits processing.

Inspection results:

- [Google HOA live test](https://search.google.com/u/1/search-console/inspect?resource_id=https%3A%2F%2Fwww.predictaf.com%2F&id=Rddct9l2tqNoUUGBHJXb6g&alt_id=yP60RM7gvraPRHJ6FpqJyw)
- [Google reserve-planning live test](https://search.google.com/u/1/search-console/inspect?resource_id=https%3A%2F%2Fwww.predictaf.com%2F&id=s46NtwRcdauD580Dk-0gxA&alt_id=O79OIAmi6stwMsowIV6Ibw)
- [Bing URL Inspection](https://www.bing.com/webmasters/urlinspection?siteUrl=https://www.predictaf.com/)

Next check: confirm the indexed state and selected canonical after the engines
process the requests. Repeated submissions do not guarantee faster indexing.
