# Multifamily CMMS page

Deployed December 28, 2026 from `8af1dee85917a9c35854da50ae5d91c653c75149`.

Live page: https://www.predictaf.com/multifamily-cmms

The page explains apartment asset records, preventive maintenance, inspection
follow-up, work orders, and service history for capital planning. It includes an
illustrative equipment handoff and four practical FAQs, with explicit human
review of diagnosis, replacement timing, integration needs, and planning assumptions.

Six relevant guides link to and from the page. The homepage footer and solution
navigation provide discovery links. Demo, pricing, and trial CTAs use the existing
conversion flows and acquisition tracking. The multifamily page omits the
HOA-specific pilot CTA.

The generated initial HTML includes its own title, description, canonical,
WebPage schema, and correctly labeled breadcrumb. The sitemap now has 22 public
pages. Render has two new exact rewrites for the clean and trailing-slash paths
to `/multifamily-cmms/index.html`, bringing the live rule count to 60.

Validation: production build, targeted ESLint, and all 11 SEO/routing/performance
tests passed. All 31 live hosting checks passed. Additional checks verified both
page variants, reciprocal links for all six guides, sitemap inclusion, homepage
discovery, and a nested missing URL returning HTTP 404. See
[verification evidence](multifamily-cmms-verification.json).

Browser checks confirmed desktop rendering, no console errors on the new page,
and a narrow viewport with 375px content/scroll width and no horizontal overflow.
The demo and trial CTAs opened their forms; pricing advanced through priorities
and team size to the contact step. No production forms were submitted.

Search engine submission and indexing confirmation are separate follow-up work.
GA4 property configuration still awaits Maggie's access.
