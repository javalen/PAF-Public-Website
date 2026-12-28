# Google Search Console and Bing Webmaster Tools

Completed December 28, 2026, using the Predictaf business account.

| Console | Property | Ownership | Sitemap status | URLs discovered |
| --- | --- | --- | --- | --- |
| [Google Search Console](https://search.google.com/u/1/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.predictaf.com%2F) | https://www.predictaf.com/ (URL prefix) | Verified with homepage HTML tag | Success | 18 |
| [Bing Webmaster Tools](https://www.bing.com/webmasters/sitemaps?siteUrl=https://www.predictaf.com/) | https://www.predictaf.com/ | Verified with homepage HTML tag | Success; 0 sitemap errors or warnings | 18 |

Both received `https://www.predictaf.com/sitemap.xml`. They were verified
independently; no Search Console import permission was granted to Bing.
The property is limited to the canonical public website, not all subdomains.

## Ownership proofs

Keep the `google-site-verification` and `msvalidate.01` meta tags in `index.html`.
These values are intentionally public ownership proofs. Removing them can revoke
verification. The build preserves them in initial HTML, and the regression suite
checks this. No DNS changes or analytics-account permissions were needed.

The verification release is `28edd21`; concise guide metadata was deployed in
`b640f39e487e4ba83694faf3816c12bbd376ba9e` after live inspection identified a
long description. The latest documentation-only receipt commit skips Render.

## Google live tests

All five sampled URLs returned **URL is available to Google / Page can be indexed**:

- Homepage: already indexed. Live smartphone inspection confirmed crawl allowed,
  successful fetch, indexing allowed, and the correct declared canonical.
- `/resources`: already indexed; live test passed.
- `/resources/capital-planning-guide`: already indexed; live test passed.
- `/pilot`: initially unknown to Google; live test passed and indexing was requested.
- `/explore-demo`: already indexed; live test passed.

The updated homepage was also added to Google's priority crawl queue. Both
indexing requests returned **Indexing requested**. Google reported **No issues
detected** in both Manual actions and Security issues. Aggregate reports for the
new property were still processing during setup.

## Bing live tests

All three sampled URLs returned **URL can be indexed by Bing**:

- Homepage: already indexed; no SEO/GEO issues found.
- `/resources`: discovered but not crawled; no SEO/GEO issues found. Indexing
  request accepted.
- `/resources/capital-planning-guide`: initially not discovered. The first live
  test flagged description length. Separate concise metadata was added for all
  ten guides while retaining their complete visible answers. The deployed guide
  description is 148 characters. Bing's live retest then reported **No SEO/GEO
  issues found**, and its indexing request was accepted.

## All-page technical audit

`indexability-report.json` records 36 successful HTTP checks: all 18 sitemap
URLs with both Googlebot and Bingbot user agents. Each returned HTTP 200 at the
canonical URL, one H1, the expected canonical, and no noindex meta/header.
Robots.txt allows crawling and advertises the submitted sitemap. Both ownership
tags remain live after the metadata update. Crawler user-agent checks alone do
not prove genuine crawler visits; the console live tests above supply the
provider-side evidence for the sampled URLs.

`webmaster-setup.json` records the exact console observations and request results.

## Ongoing monitoring

Check Google's Pages report and Bing's Site Explorer/URL Inspection after their
reports populate. Track the pilot and guide URLs whose index states were pending.
If a real crawl or canonical error appears, inspect the affected URL before
requesting indexing again. Retain the sitemap URL and resubmit only when needed;
it is regenerated whenever the website is built.

Successful sitemap processing and live eligibility do not mean every page is
already indexed, and they do not guarantee inclusion or rankings. No immediate
repeated crawl requests or scheduled monitoring task were created.

References: [Google URL Inspection](https://support.google.com/webmasters/answer/9012289),
[Google Sitemaps report](https://support.google.com/webmasters/answer/7451001),
[Bing URL Inspection](https://www.bing.com/webmasters/help/url-inspection-55a30305).
