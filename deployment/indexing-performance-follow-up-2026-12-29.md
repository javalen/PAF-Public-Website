# One-time indexing and mobile performance follow-up

Checked December 29, 2026, approximately 9:00–9:10 AM Pacific, using the existing
signed-in verified `https://www.predictaf.com/` properties. This completes the
scheduled one-time follow-up; no recurring check was created.

## Google Search Console

All **14 scheduled URLs are indexed**, with successful stored fetches, crawling
and indexing allowed, their expected self-declared canonicals, and Google's
selected canonical **Inspected URL**. About and the three newer solution/template
pages have progressed from unknown/not indexed to indexed since yesterday.
The ten guides retain their indexed status.

| Path (guides prefixed `/resources/`) | Google stored last crawl | Bing stored last crawl, displayed verbatim |
| --- | --- | --- |
| preventive-maintenance-guide | Dec 29, 2026, 12:43:53 AM | Yesterday at 11:32 |
| apartment-building-maintenance-checklist | Dec 29, 2026, 2:23:53 AM | Yesterday at 11:10 |
| cmms-for-property-managers | Dec 28, 2026, 2:36:55 PM | Yesterday at 11:32 |
| hvac-maintenance-schedule | Dec 29, 2026, 1:58:54 AM | Yesterday at 11:09 |
| building-asset-inventory | Dec 29, 2026, 3:23:30 AM | Yesterday at 11:09 |
| reactive-preventive-predictive-maintenance | Dec 28, 2026, 2:54:12 PM | Yesterday at 11:09 |
| capital-planning-guide | Dec 28, 2026, 2:19:41 PM | Yesterday at 11:09 |
| predictaf-vs-spreadsheets | Dec 5, 2026, 7:44:17 AM | Yesterday at 11:10 |
| predictaf-vs-property-management-software | Dec 10, 2026, 9:49:57 PM | Yesterday at 11:09 |
| inspection-work-orders | Dec 3, 2026, 9:59:58 PM | Yesterday at 11:09 |
| /about | Dec 28, 2026, 4:31:13 PM | Yesterday at 12:24 |
| /multifamily-cmms | Dec 29, 2026, 5:53:53 AM | Yesterday at 14:23 |
| /asset-inventory-template | Dec 29, 2026, 4:29:13 AM | Yesterday at 16:47 |
| /multifamily-preventive-maintenance-checklist | Dec 28, 2026, 5:10:00 PM | Yesterday at 17:06 |

Google uses Googlebot smartphone for these stored crawls. Times above are
transcribed from each engine's UI; Bing's relative labels are preserved instead
of inferring a timezone from inconsistent discovered-date conventions.

The pending `predictaf-vs-spreadsheets` recrawl request returned **Quota Exceeded**
again. **Zero new Google requests were accepted.** No further individual requests
were attempted after that response. The other two guide recrawl requests and
the About/CMMS/template direct requests therefore were not newly submitted.
Do not confuse their now-indexed status with request acceptance. The three
remaining guides still show crawls predating their December 28 content update.
The seven previously accepted guide requests were not repeated.

A current live smartphone test of the preventive-maintenance checklist at
9:06:52 AM passed: available to Google, fetch successful, crawl/index allowed,
correct self-canonical, one valid Breadcrumbs item. This current fetch succeeded
despite yesterday's DNS failure; it does not establish sitemap recovery.

## Bing Webmaster Tools

All 14 scheduled URLs now appear in stored reports as **URL cannot appear on
Bing**, with crawl allowed Yes, page fetch Successful, indexing allowed No, and
canonical `--`. These are not indexed-status successes. The reports still refer
to older crawl attempts; they do not explain the underlying exclusion beyond
that displayed status. About/CMMS/templates have progressed from Not discovered
to discovered but excluded. All guides and About/CMMS show discovered December
28; the two templates show discovered December 29 in Bing's UI.

Two current representative Live URL tests passed:

- `/resources/predictaf-vs-spreadsheets`, about 9:01: URL can be indexed by Bing,
  No SEO/GEO issues found, two markup types.
- `/multifamily-cmms`, about 9:06: same successful live eligibility result.

These tests conflict with the older stored exclusions but do not prove Bing
has indexed either page. No accepted Bing submission was repeated. No claim
is made that all 14 were live-retested today.

## Sitemap regression and DNS recovery

- Google: **Couldn't fetch**, 24 previously discovered pages, last read December
  28. Detail: **Sitemap could not be read / General HTTP error, 1 instance**.
- Bing: **Error**, zero discovered URLs in the current sitemap report, last
  submission/crawl displayed December 29.
- Thus neither current report confirms processing of all 24 requested URLs,
  or the **25** URLs now actually in the public sitemap (the walkthrough was
  added after this automation's saved instructions).
- Independent public requests now return HTTP 200 for sitemap.xml and robots.txt.
  The sitemap contains 25 `<loc>` entries; robots allows `/` and points to the
  correct HTTPS sitemap. The checklist also returns 200.
- Google Public DNS and Cloudflare DNS-over-HTTPS both now return DNS Status 0
  and the expected Render/Cloudflare CNAME chain for www.predictaf.com, ending
  at 216.24.57.16 / 216.24.57.18. Yesterday both returned SERVFAIL / unreachable
  authoritative DNS. Resolution has recovered at this observation; sustained
  availability is not established by one check.

The sitemap failure is a material regression from yesterday's observed Google
Success and Bing Processing. DNS/hosting settings were left unchanged. No
sitemap submission was repeated during this quota-blocked follow-up. A later
sitemap retry and Bing recrawl/status check remain appropriate after stable DNS
access. No walkthrough indexing request was added to this scheduled scope.

## Mobile PageSpeed measurements

Three completed mobile PageSpeed Insights runs per page, with consistent
Emulated Moto G Power, Lighthouse 13.9.0, Slow 4G, initial page load, single page
session, HeadlessChromium 159.0.8154.58. Captured approximately 9:01–9:04 AM PST.
All 12 runs succeeded without quota errors. Metrics below are medians of the
displayed rounded values; each metric's median is independent of score median.
Full measurements and 12 report links: `mobile-pagespeed-2026-12-29.json`.

| Page | Performance | FCP | LCP | Speed Index | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home, including pricing | 93 | 0.9 s | 0.9 s | 2.5 s | 60 ms | 0 |
| Demo | 100 | 0.9 s | 0.9 s | 1.0 s | 30 ms | 0.032 |
| Pilot | 100 | 0.9 s | 0.9 s | 1.4 s | 70 ms | 0.002 |
| Trial entry | 88 | 0.9 s | 3.8 s | 1.0 s | 100 ms | 0 |

No field data was available on any of the four reports; no field INP/Core Web
Vitals result or pass is claimed. These are lab results, not real-user timing.
The previous before/after JSONs were reviewed: they measure resource inventories
and payload reductions, with no valid predeployment timing baseline. Consequently
no percentage speed gain or pre/post timing improvement can be established.
Home varied 91–100 (LCP 0.9–2.6 s, TBT 10–380 ms), illustrating lab variability.

Pricing is an anchor on the homepage and receives no independent PageSpeed score.
Browser checks exercised priorities → team size → contact details, Previous/Next,
and retained selections at a 390×844 viewport override. Pricing contact details
were reached without submission. Home/pricing, demo and pilot measured 375px
client/scroll width; trial measured 390px, without horizontal overflow. Trial's
initial form rendered and Continue stayed disabled with empty fields. No leads,
accounts or bookings were created. Viewport override was reset afterwards.

### Remaining opportunities

- Trial's LCP is 3.8–4.0 s across all three runs. The selected LCP element in
  run three is the “Sign Up for Free” H1. Inspect its lazy route/render dependency
  path and font timing before making another change. The insight's observed
  render-delay breakdown is not interchangeable with simulated lab LCP.
- Trial run three flags about 103 KiB unused JavaScript: about 75.7 KiB in GA4
  gtag (180.9 KiB transferred) and 27.7 KiB in the shared main bundle (87.2 KiB
  transferred). Further code splitting and third-party scheduling deserve
  investigation while preserving acquisition/conversion capture. GA4 settings
  still await Maggie's access; nothing was changed here.
- Reports flag remaining unused CSS (about 13–14 KiB), image dimension omissions,
  and small cache/render-blocking opportunities. Home/pilot accessibility 96
  includes contrast findings; trial 98 flags a missing main landmark.
- Trial's SEO score of 69 reflects its deliberate `noindex, follow` entry-page
  policy, confirmed in public HTML. It is not a newly discovered block on a
  marketing page and was not changed for a score increase.

This is a measurement/reporting task. No application code or production settings
were changed, and no additional automated run was scheduled.
