# About page rollout

Public URL: `https://www.predictaf.com/about`. The page explains Predictaf's
physical-asset and reserve-planning focus using the workflows already described
on the public website. It introduces no founder biography, customer outcome,
professional credential or performance statistic.

Deployed source: `46a2119`. Render deploy `dep-dcpc6ma9lscs73e46l6g`
reported Live after a successful 43.7-second build/deploy.

## Content

- Asset evidence: inspections, work orders, service history and documents.
- System outlook: condition, useful-life, timing and cost assumptions.
- Facility plan: the wider capital and funding impact of component changes.
- Review: staged material changes, approvals, explanations and snapshots.
- Human responsibilities: evidence validation, qualified technical assessment,
  authorized funding decisions, and requirements/professional-scope review.
- Policy-controlled automation and AI-assisted explanations are distinguished
  from independent validation and human decision authority.

An illustrative roof workflow explains the handoffs without claiming a
customer result or predicting failure. Links lead to HOA maintenance, reserve
planning, relevant guides, privacy/AI disclosures and all four existing
conversion destinations.

## Implementation and checks

The page uses the site's existing visual styles and renders in both the client
router and initial generated HTML. AboutPage JSON-LD refers to the existing
Organization identity. It has its own title, description, canonical and
breadcrumbs and appears in the 21-URL sitemap.

Homepage, product-page and resource footers link to About. Two exact Render
rewrites serve `/about` and `/about/` from `/about/index.html`; the other rules
are preserved. The hosting manifest now describes 58 rewrite rules.

Production build, nine regression tests, targeted ESLint and whitespace checks
passed. The About regression checks generated content, human-review wording,
organization schema, discovery links and supported destinations. No production
business form is submitted in this rollout. Actual search indexing and GA4
ingestion are separate from deployment verification.

## Production verification

All 30 live hosting checks passed (21 public pages, three missing-page/asset
404s, and six redirects). Additional checks passed for both About URL variants:
200 responses, initial content, one H1, correct self-canonical, index permission,
AboutPage/Organization relationship and all four conversion links. Discovery
links are present on the homepage, product pages and resource pages. The
sitemap contains 21 URLs and unknown nested About paths return 404.
See `about-page-verification.json` for the recorded results.

Desktop and mobile browser checks confirmed readable workflow/review sections,
a working human-review anchor and no horizontal overflow at the tested mobile
size. The homepage About link and About's pricing/demo links reached their
expected destinations. No JavaScript errors were logged in the checked session.
No business leads or trial accounts were created.

## Search Console and Bing submission

Completed December 28, 2026 for `https://www.predictaf.com/about`.

- Google's stored index report initially said the URL was unknown/not indexed.
  Its live smartphone test at 12:23:29 PM passed: available to Google, page can
  be indexed, fetch successful, crawling and indexing allowed, self-canonical
  correct, and one valid Breadcrumbs item.
- Google's individual indexing request returned **Quota Exceeded**. It was not
  accepted. The existing sitemap was successfully resubmitted and processed
  with **Success, 21 discovered pages**, including About.
- Bing initially reported Not discovered. Its actual live test at 12:23 passed
  with **URL can be indexed by Bing**, **No SEO/GEO issues found**, and two markup
  types detected. Bing accepted the individual indexing request and displayed
  **Indexing requested**.
- Bing's sitemap refresh was submitted; the final observed row was
  **Processing, 20 discovered URLs** from its previous crawl. The live sitemap
  contains 21 URLs. This count awaits processing.

The existing one-time December 29, 9 AM Pacific follow-up was updated to include
the pending Google About request and About's stored indexing status, alongside
the three remaining guide requests and ten-guide checks. Index eligibility and
accepted submissions do not establish that About is already indexed.

[Google live inspection](https://search.google.com/u/1/search-console/inspect?resource_id=https%3A%2F%2Fwww.predictaf.com%2F&id=O2SrqJqmsSXysAvRB9xrng&alt_id=-oVFOyqb9f0IMm0ymgIrRQ)
· [Bing inspection](https://www.bing.com/webmasters/urlinspection?siteUrl=https%3A%2F%2Fwww.predictaf.com%2F&urlToInspect=https%253A%252F%252Fwww.predictaf.com%252Fabout)
