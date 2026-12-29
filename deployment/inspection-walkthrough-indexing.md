# Inspection-to-work-order search submission

Checked December 28, 2026, approximately 5:28–5:32 PM Pacific, in the verified
`https://www.predictaf.com/` Google Search Console and Bing Webmaster properties.

URL: https://www.predictaf.com/inspection-to-work-order

## Google Search Console

Stored inspection reported **URL is not on Google**, with the reason **URL is
unknown to Google**, no recorded crawl, and no detected referring sitemap.

The live smartphone test failed at 5:29:05 PM, and a bounded retry at 5:29:31 PM
failed with the same result: **URL is not available to Google**, **Page cannot
be indexed: Not available due to a site-wide issue**, and **Failed: DNS server
unresponsive**. Crawl allowed was Yes, but page fetch failed. Indexing allowed
and canonical could not be determined. Request indexing was disabled on the
failed live report. No direct Google indexing request was accepted in this task.
This blocker differs from the daily quota encountered on earlier submissions.

The existing sitemap was resubmitted successfully. Its table still reported
Success and 24 previously discovered pages; the live file contains 25 URLs.
Submission acceptance does not establish successful reprocessing or indexing.

## Bing Webmaster Tools

Stored inspection reported **Not discovered**. The direct URL submission was
accepted and the interface confirmed **Indexing requested**.

The Live URL report failed to load index, SEO/GEO, and markup insights. One
bounded retry ended with **Error encountered while inspecting Live URL**. The
error dialog was dismissed without retrying further. No successful Bing live
indexability result was obtained. Do not reuse a result from an older URL.

The existing sitemap was resubmitted successfully for processing. Its table
changed to Processing with 24 previously discovered URLs. Bing displayed
December 29 in date columns; the local check occurred December 28 Pacific.

## DNS investigation and public checks

Read-only HTTP requests from this machine returned 200 for the walkthrough,
robots.txt, and sitemap.xml. The page declared its own canonical, had no noindex,
and the sitemap contained the walkthrough among 25 URLs. Robots allowed `/`.
These successful requests do not establish healthy DNS for uncached crawlers.

Independent DNS-over-HTTPS checks returned SERVFAIL (Status 2):

- Google A lookup for www.predictaf.com: nameservers did not respond at the
  predictaf.com delegation. Reported addresses were 75.2.118.134,
  99.83.147.209, 76.223.26.245, and 13.248.158.180.
- Google NS lookup for predictaf.com: the same unresponsive delegation.
- Cloudflare A lookup: EDE(22), No Reachable Authority at delegation predictaf.com.

An earlier direct resolver lookup briefly returned the existing Render CNAME
chain, while subsequent direct queries failed. Cached success is insufficient
to rule out the authoritative DNS availability issue. No DNS, domain, hosting,
or application configuration was changed during this submission task.

## Remaining work

Restore or confirm authoritative DNS availability with the DNS provider, then
rerun both live tests and retry the Google direct indexing request. Respect
Google's daily quota if that becomes the next blocker. Inspect stored indexing
status, selected canonicals, last crawl, and sitemap processing afterward.
Avoid repeating Bing's already accepted direct submission unnecessarily.

Actual indexing is pending. No scheduled follow-up was changed. Adding this URL
or DNS recovery work to tomorrow's follow-up requires explicit authorization.
