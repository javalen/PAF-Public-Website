# Predictaf SEO and AI visibility: phase 1

Audit date: December 28, 2026. Repository: PAF-Public-Website.

Hosting rollout completed December 28, 2026: production uses a Render static site with exact page rules, true 404s, and a separate alternate-domain redirect site. All 41 production checks pass.
See [the Render rollout configuration and access status](../deployment/README.md).
The Nginx example below is a generic alternative, not this site's live configuration.

## Confirmed production findings

Direct HTTP checks of public URLs (not search snippets) found:

| URL or area | Before this change | Action |
| --- | --- | --- |
| www.predictaf.com and www.predictiveaf.com | Both return 200; both declare www.predictaf.com canonical. Bare domains redirect to their respective www hosts. | Preserve www.predictaf.com as the existing preferred domain. Redirect the alternate domain at hosting/CDN. |
| Homepage | Initial HTML contains a short hero and FAQs; most product content requires JavaScript. | Render the actual React homepage during the build. |
| /pilot/ | Correct title, but empty root and no initial H1. | Render the actual pilot page; normalize its canonical to /pilot. |
| /resources and /explore-demo | Return homepage HTML and homepage canonical in initial response. | Generate route-specific HTML; hosting must serve directory index files before fallback. |
| Missing page and missing resource | Return 200 and homepage HTML. | Add a client not-found view, noindex policy, generated 404 page, and hosting recipe for real 404 status. |
| Sitemap | Lists homepage, resource index, and ten guides; omits other public pages. | Generate the sitemap from the same list as the 18 rendered public pages. |
| Robots | Wildcard Allow: / and correct preferred-domain sitemap. | Retain existing access. No extra AI text file is necessary. CDN/WAF bot behavior still needs separate verification. |
| Metadata | Several routes inherit homepage title, canonical and schema; pilot changes only title/description in JavaScript. | Shared metadata resolver for generated HTML and all client routes. |
| Conversions | No consistent confirmed-success events across the principal forms; Bing counted in AI referral events. | Add confirmed lead/sign-up events with session acquisition context; keep Bing separate from AI sources. |

## Implemented

- Build-time React rendering for homepage, pilot, demo, resources and ten guides, support, quick start, privacy, and careers. No second manually maintained homepage copy. All generated public pages have one H1, their own canonical and description, standard social metadata, and parseable JSON-LD.
- Organization and WebSite identities are consistent. Article pages reference the publisher and their own main entity URL. SoftwareApplication describes the homepage product; no invented pricing, ratings, certifications, or customer outcomes were added.
- Utility pages, shareable quotes, newsletter views, social redirects, and unknown routes receive noindex in the client; generated login/register/brand shells and fallback HTML also contain noindex before JavaScript. Noindex is an indexing preference, not access control.
- Route-level lazy loading and deferred legacy pricing wizard. The main JS bundle decreased from approximately 410 KB to 88 KB gzip in local production builds. Additional chunks load as needed; this is not a total-transfer or Core Web Vitals measurement.
- The below-the-fold story photograph uses lazy loading and asynchronous decoding.
- Regression tests cover initial HTML, metadata, sitemap membership, JSON-LD, local asset existence, route index policy, attribution, and analytics failure isolation.

## Deployment requirements

Deploy only the complete `dist` folder. `dist-ssr` is a build-only server bundle and must not be published. The build requires the existing development dependencies (Vite and its React plugin).

The host must serve `/resources/index.html` for `/resources` and `/resources/`, and the equivalent file for every generated route. Falling back to `/index.html` for all URLs defeats these fixes. See `docs/seo-hosting-nginx.example.conf` for a reviewable Nginx recipe; adapt it to the actual CDN/host, preserving existing TLS, API routes, cache policy, and assets. The configuration was not installed on production.

1. Redirect predictiveaf.com and www.predictiveaf.com to https://www.predictaf.com with a permanent redirect, retaining the path and query string. Redirect HTTP and the bare preferred domain as well.
2. Serve existing generated HTML before SPA fallback. Known dynamic application routes use `spa.html`, which is noindex. Unknown paths return HTTP 404 with `404.html`.
3. Purge stale HTML at the CDN. Recheck `/`, `/pilot`, `/pilot/`, `/explore-demo`, `/resources`, one real guide, a missing guide, and a missing top-level URL. Inspect raw responses before executing JavaScript.
4. Verify preferred-domain properties in Google Search Console and Bing Webmaster Tools. Submit `/sitemap.xml`, inspect representative URLs, and review indexing/canonical reports. No account changes were made in this task.
5. Measure mobile Core Web Vitals and test critical forms after deployment. Large signup images, fonts, and third-party scripts remain opportunities; no field performance claim is made here.

## Measurement setup

Existing GA4/Clarity installations are reused. No new analytics provider was added.

| Event | Trigger | Meaning |
| --- | --- | --- |
| generate_lead, lead_type=demo_request | Demo lead API resolves successfully | Contact captured for interactive demo; not a calendar booking |
| generate_lead, lead_type=pilot_interest | Pilot lead API resolves successfully | Pilot conversation requested; not pilot enrollment |
| generate_lead, lead_type=pricing_request | Pricing API confirms receipt | Pricing inquiry received |
| sign_up, lead_type=trial_registration | Registration API confirms success | Organization registration completed |
| ai_referral | Recognized AI referrer on page entry | Attributable AI referral; not proof of a citation |

Conversion parameters: `lead_type`, `landing_path`, `conversion_path`, `referral_source`. Register these as event-scoped GA4 custom dimensions where needed, plus the existing `ai_source` dimension. Configure the relevant events as GA4 key events and validate them in DebugView after deployment. Session storage preserves the first observed landing path and a coarse referral source through same-origin navigation; new event payloads exclude query strings, contact details, quote IDs, and form values. This is session attribution, not CRM revenue attribution or cross-domain tracking. Existing GA4 page-view collection is unchanged.

Completed Google calendar appointments cannot be verified from iframe focus, clicks, or loads. A trusted provider callback, verified confirmation destination, or server-side integration is required before recording `demo_booked`. No synthetic booking event was added. Hidden referrers, privacy tools, and browser storage restrictions limit attribution. Google and Bing referrals do not by themselves establish AI usage.

## Validation

- `npm run build`: produces 18 complete public pages and three utility shells, sitemap, 404, and SPA fallback.
- `npm run test:seo`: passes generated-content and attribution regression checks.
- Targeted ESLint: passes for new SEO modules and changed public components except existing registration lint issues. Repository-wide lint has unrelated existing errors. A comparison of all 12 modified tracked JS/JSX files against HEAD found no new lint issues (four baseline findings, two remaining).
- `git diff --check`: whitespace validation.
- Browser validation passed for homepage-to-resources navigation, lazy-loaded demo and pilot pages, updated titles/canonicals, and missing-resource noindex. No JavaScript errors were logged on the checked public pages. No production leads or registrations were submitted. True HTTP 404 and domain redirects still require hosting deployment.

Guidance: [Google AI search optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [OpenAI crawler controls](https://developers.openai.com/api/docs/bots).
