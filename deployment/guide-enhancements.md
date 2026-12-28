# Maintenance guide enhancements

Source commit: `23698fb`. Deployment: existing `pafpublic` Render static site,
automatic build from `main`. No routes or analytics configuration changed.

All ten existing guides now include:

- A distinct original scenario, explicitly labeled as illustrative.
- A five-item checklist suited to the guide's topic (50 checklist items total).
- Authoritative references with a short explanation of what each supports.
- Contextual next-step copy and links to HOA maintenance and reserve planning,
  plus existing demo, pilot, pricing and trial destinations.
- In-page links to the example, checklist and sources.
- A visible update date matching Article `dateModified` and sitemap `lastmod`.

The shared renderer serves the same content in generated initial HTML and the
client application. Source URLs also appear as Article citations. Original
guide URLs, concise search descriptions and self-canonicals are retained.

## Sources

- [DOE operations and maintenance guidance](https://www.energy.gov/cmei/femp/operations-and-maintenance-challenges-and-solutions): maintenance strategy background.
- [DOE Operations & Maintenance Best Practices Guide, Release 3.0 (2010), chapter 4](https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf#page=45): CMMS needs assessment and records. The page labels this as a process reference rather than a current software feature comparison.
- [EPA moisture-control guidance](https://www.epa.gov/indoor-air-quality-iaq/moisture-control-guidance-building-design-construction-and-maintenance-0): building maintenance context for water and moisture observations.
- [CAI reserve-study guidance](https://blog.caionline.org/new-reserve-study-standards/): relationship between reserves, maintenance and structural inspections.

Examples and checklists are original educational material, not copied vendor
comparisons, customer results, prescribed technical service intervals, or
jurisdiction-specific compliance advice. Reference links do not imply an
endorsement of Predictaf. No new product capability or performance claim is
introduced.

## Validation

Production build, eight regression tests, targeted ESLint and whitespace
checks passed before deployment. Tests verify every guide's unique example,
five-item checklist, source references, product and conversion links, anchor
targets, visible dates, Article citations, sitemap dates and HTML escaping.
The existing page, route and attribution tests also pass.

GA4 property administration and ingestion verification remain pending Maggie's
access. Business forms are not submitted as part of this content rollout.

Live deployment verification passed for all ten guides. The machine-readable
results are in `guide-enhancements-verification.json`: examples, all 50
checklist items, citations, product/conversion links, canonicals and Article
metadata are present in initial HTML. All ten sitemap dates match the update.

Browser checks of the reserve guide confirmed desktop/mobile readability,
working in-page example/checklist/source navigation and no horizontal overflow
at the tested mobile size. The preventive maintenance checklist also rendered
correctly. Links from the guides reached both new product pages. The checked
browser session logged no JavaScript errors. Eight local regression tests and
the 29 live hosting checks passed. Actual search reindexing is not claimed.
