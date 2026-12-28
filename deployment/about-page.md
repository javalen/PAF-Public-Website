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
