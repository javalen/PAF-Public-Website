# Render website hosting

The recorded production website is Render static site
[`srv-cpvpo02ju9rs73aisfc0`](https://dashboard.render.com/static/srv-cpvpo02ju9rs73aisfc0),
connected to `javalen/PAF-Public-Website`. The service ID is recorded in
`PAF-Communications/deployment/activation-2026-11-30.md` in the shared workspace.
There was no existing local `render.yaml`, Nginx configuration, or deployment
workflow for this website. Effective routing is managed in Render's dashboard.

## Prepared configuration

`render-hosting.json` is a generated deployment manifest, **not an automatically
applied Render Blueprint**. Every `npm run build` refreshes it from the same page
inventory that generates the HTML and sitemap. Its `routes` array uses Render's
redirect/rewrite API format. The surrounding service and domain fields document
the deployment target and intended host policy; do not submit the entire file
to the routes API.

- Publish only `dist`. Build with the existing production environment and
  `npm ci && npm run build`. Never publish `dist-ssr`.
- Exact clean-path and trailing-slash rules serve generated index HTML for
  public pages and utility shells.
- Only actual dynamic app routes (quotes, newsletter views, social links)
  rewrite to `spa.html`. Assets and newsletter static files remain real files.
- No `/*` or `/resources/*` catchall exists. Unmatched URLs must reach Render's
  native HTTP 404 handling. Do not rewrite unknown URLs to `404.html`: a rewrite
  would incorrectly return 200. The build includes `404.html`; whether Render
  uses its body should be verified independently from the required 404 status.

## Live rollout order

1. Sign in to the existing Render service. Capture its exact name, linked
   repository/branch, build command, publish directory, environment variable
   names, current redirect/rewrite rules, domains, and certificate status.
   Keep secret values out of evidence files. Export current route rules for
   rollback. No live settings have been changed yet.
2. Review and publish the phase 1 code to the linked branch using the existing
   deployment process. Preserve existing production environment values. Wait
   for the complete build to deploy before changing routes.
3. Check `/resources/index.html`, a real guide's `/index.html`,
   `/pilot/index.html`, `/explore-demo/index.html`, and `/spa.html` are present.
   Render may normalize explicit index URLs to clean paths; inspect the final
   initial HTML to verify the route-specific title and content.
4. Reconcile existing rules with the manifest. Preserve unrelated intentional
   redirects after reviewing their purpose. Remove the blanket homepage
   rewrite and apply exact generated-page/app rules. Render's routes API
   replaces all rules, so use the backed-up rules when constructing any update.
   Simply adding a Blueprint does not remove old catchall rules.
5. Run `npm run verify:hosting` against production. It performs only read-only
   requests: all public pages must have their canonical and H1 in initial HTML,
   missing pages/assets must return 404, and alternate domains must redirect
   permanently while retaining the path and query string.

## Domain redirects

Preferred origin: `https://www.predictaf.com`.
Redirect `predictaf.com`, `predictiveaf.com`, and `www.predictiveaf.com` to that
origin using 301 (or equivalent permanent 308), preserving paths and queries.

Render already manages HTTP-to-HTTPS and the paired apex/www redirect for a
custom domain. Its static-site path rules do **not** match the incoming host.
A `/* -> https://www.predictaf.com/*` rule on a site serving both domains is not
a safe hostname redirect: it can affect the preferred domain and is bypassed
for real files.

After inspecting live settings and DNS, use an existing hostname-aware edge
redirect if one is available. Otherwise, the alternate domain needs a dedicated
redirect-only origin/site, leaving the canonical static site intact. Do not
change DNS or move domain bindings until the redirect origin and valid HTTPS
certificate are ready. Do not change email/MX records or other subdomains.
The manifest describes the desired policy; the provider-specific domain
configuration remains pending authenticated inspection.

## Access and validation status

December 28, 2026: the service dashboard opened at Render's sign-in page. No
Render API token is available in the current process. Live rule inspection,
domain changes, deployment, and production acceptance are blocked on sign-in.
The generated route configuration and all five local SEO/hosting regression
tests pass. Authentication is the next step, not permission to change unrelated
services or introduce a new hosting architecture.

References: [Render path rules](https://render.com/docs/redirects-rewrites),
[custom domains](https://render.com/docs/custom-domains),
[replace routes API](https://api-docs.render.com/reference/put-routes).
