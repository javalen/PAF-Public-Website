# Updated guide recrawl submissions

Completed December 28, 2026 in the verified Google Search Console and Bing
Webmaster Tools properties for `https://www.predictaf.com/`.

## Indexability and submissions

All ten guides were already indexed in Google's stored index report. All ten
passed Google's actual live smartphone inspection: fetch successful, crawling
allowed, indexing allowed, and the expected self-canonical. All ten also passed
Bing's actual Live URL test with “URL can be indexed by Bing.” This verifies
eligibility, not that a refreshed copy is already in either index.

| Guide slug | Google live | Google recrawl request | Bing live | Bing submission |
| --- | --- | --- | --- | --- |
| preventive-maintenance-guide | Pass | Accepted | Pass | Accepted |
| apartment-building-maintenance-checklist | Pass | Accepted | Pass | Accepted |
| cmms-for-property-managers | Pass | Accepted | Pass | Accepted |
| hvac-maintenance-schedule | Pass | Accepted | Pass | Accepted |
| building-asset-inventory | Pass | Accepted | Pass | Accepted |
| reactive-preventive-predictive-maintenance | Pass | Accepted | Pass | Accepted |
| capital-planning-guide | Pass | Accepted | Pass | Accepted |
| predictaf-vs-spreadsheets | Pass | Daily quota exceeded | Pass | Accepted |
| predictaf-vs-property-management-software | Pass | Not attempted after quota exhausted | Pass | Accepted |
| inspection-work-orders | Pass | Not attempted after quota exhausted | Pass | Accepted |

Google displayed the accepted priority-crawl-queue confirmation for seven
requests. The eighth displayed “Quota Exceeded” and instructed trying again
tomorrow; no further individual requests were attempted. The remaining three
are included in the resubmitted sitemap. They can be individually requested
after the quota resets if still necessary; do not repeat accepted requests.

Bing accepted all ten URLs through its batch URL Submission form. Each URL
appeared in the submitted list, daily submissions increased from four to 14,
and the remaining quota decreased from 96 to 86. Some stored Bing crawl reports
still showed older “Indexing allowed? No” results from earlier crawls despite
the successful current live tests. Those reports await recrawling; the current
tests do not establish that Bing has indexed the updated guides.

The existing sitemap was resubmitted successfully to both engines. Google
reported Success with 20 discovered URLs. Bing reported 20 discovered URLs
before resubmission, then Processing, and finally Success with 20 URLs after
refresh. All ten updated guides are in that
sitemap with accurate update dates.

## Title-length findings

Bing's initial live tests flagged titles above its 70-character recommendation
on six guides. Search titles were shortened for all ten guides in commit
`ff136aa`, retaining the full question-style visible H1s, original URLs and
canonicals. Build, eight regression tests and targeted lint passed. All ten
deployed titles were checked against the intended values and remain below 70
characters; see `guide-title-verification.json`.

The initial indexability tests remained successful even where Bing reported
title length. This was an SEO improvement rather than an indexing block.

A fresh Bing live retest of the preventive-maintenance guide at 12:09 confirmed
“URL can be indexed by Bing” and “No SEO/GEO issues found” after the title fix.
The other titles were verified from live production HTML; no claim is made
that all six former findings were separately retested inside Bing after the fix.
