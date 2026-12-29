# Production website hosting

Verified December 28, 2026. All **41 production acceptance checks pass**.

| Service | Purpose | Publish directory | Domains |
| --- | --- | --- | --- |
| [pafpublic](https://dashboard.render.com/static/srv-cpvpo02ju9rs73aisfc0/settings) | Main static website | `dist` | www.predictaf.com; predictaf.com redirects to www |
| [pafpublic-domain-redirect](https://dashboard.render.com/static/srv-dcpaun3tqb8s73aabgvg/settings) | Alternate-domain permanent redirects | `dist-redirect` | www.predictiveaf.com; predictiveaf.com redirects to www |

Both services build `javalen/PAF-Public-Website` on `main`. The hosting rollout
was deployed from `8e42890961a0974bb0aca4c1dac1cb72dbf5f751`; subsequent ownership
and metadata updates are documented in [webmaster setup](webmaster-setup.md). Existing website production environment
values and build command were preserved. Later documentation/verification-only
commits can use `[skip render]` to avoid unnecessary deployments.

## Page routing and 404s

`render-hosting.json` records the main site's configuration and 66 live rewrite
rules. The build regenerates this manifest from the shared page inventory. It
is a deployment manifest, not a self-applying Render Blueprint: effective rules
remain configured in Render's Redirects/Rewrites editor. Apply route additions
there when adding new public pages. The `routes` array uses Render's API format;
do not submit the entire manifest to the routes API.

- The homepage is a real index file. Exact clean-path and trailing-slash rules
  serve each generated public page or utility shell from its own index HTML.
- Only existing quote, newsletter, and social application routes use `spa.html`.
- The original `/* -> /index.html` blanket rewrite was removed. No broad
  `/resources/*` rewrite exists. Unknown pages, guides, and missing assets return
  HTTP 404, with the generated noindex `404.html` body verified in production.
- Always publish complete `dist`, never `dist-ssr`. The temporary server bundle
  is build-only. Utility pages are noindex; that is not access control.

## Domain redirects

The preferred origin is `https://www.predictaf.com`. Render automatically
handles HTTP-to-HTTPS and apex/www pairs. The isolated redirect site's single
`/* -> https://www.predictaf.com/*` **Redirect (301)** rule handles the alternate
domain. Its build publishes only a diagnostic text file, with no index or
website assets that could override redirects. Its only environment setting is
`SKIP_INSTALL_DEPS=true`; it requires no application secrets.

`render-domain-redirect.json` records that service. Keep its redirect rule off
the main site: Render path rules have no hostname condition. Paths and query
values survive the redirects; Render may reorder query keys. Root redirects,
nested paths, HTTP/HTTPS, and valid TLS were verified after certificate issuance.

Only one DNS record changed, using the existing cPanel account's DNS API:

| Record | Before | After |
| --- | --- | --- |
| www.predictiveaf.com CNAME, TTL 7200 | pafadminpanel.onrender.com. | pafpublic-domain-redirect.onrender.com. |

The apex A record remains `216.24.57.1`. Every other record was compared before
and after the update and remained unchanged, including mail and other subdomains.
The old CNAME also resolves into Render's network, so cached records are compatible
with the moved hostname binding during DNS propagation. All four domain bindings
have issued certificates. No DNS is pointed at Mochahost's website endpoint.

## Evidence and verification

- `hosting-before.json`: prior service, deployment, rules, and domain bindings.
- `hosting-after.json`: live services, deployment IDs, DNS change, and backup.
- `hosting-verification.json`: 27 main acceptance checks and 14 additional checks,
  including root redirects, slash variants, utility noindex, and custom 404 body.
- `npm run verify:hosting`: repeat read-only live checks without submitting leads.
- `npm run test:seo`: fourteen local page, route, walkthrough, attribution, template-download, and performance regression tests.
- [Multifamily CMMS rollout](multifamily-cmms.md): new solution page and production verification.
- [Asset inventory template](asset-inventory-template.md): public Excel download and page rollout.
- [Multifamily preventive maintenance checklist](maintenance-checklist.md): task register and public workbook rollout.
- [Inspection-to-work-order walkthrough](inspection-walkthrough.md): interactive example, product workflow, and deployment checks.
- [Template distribution branding](template-distribution-branding.md): logo and connected-workflow message in both public XLSX downloads.

Production business forms were not submitted. This rollout verifies public
routing and search metadata, not registration transactions or calendar bookings.

## Rollback

For a page-build rollback, redeploy the prior known-good source using the
recorded previous deployment. Restore compatible route rules at the same time:
older builds might not include generated pages or `spa.html`. The prior blanket
rewrite is recorded for recovery, but reinstates the SEO/soft-404 defects.

For an alternate-domain rollback, move the www.predictiveaf.com binding and its
automatically managed apex pair back to pafpublic, then restore only the www
CNAME to its recorded prior target. Verify certificates and public responses;
do not delete the redirect service before bindings are safely restored. A DNS
backup exists at `/home/predicti/.paf-deploy/backups/public-website-seo-20261228/dns-before.json`.
Keep mail, application subdomains, certificates, and production environment
values intact. The preferred domain is unaffected by the alternate-domain site.

References: [Render path rules](https://render.com/docs/redirects-rewrites),
[custom domains](https://render.com/docs/custom-domains),
[replace routes API](https://api-docs.render.com/reference/put-routes).
