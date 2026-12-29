# Multifamily preventive maintenance checklist

Source commit: `1e87ee3`. Public page:
https://www.predictaf.com/multifamily-preventive-maintenance-checklist

The page provides an ungated Excel download, eight review prompts, a four-step
scheduling workflow, 21 field definitions, five FAQs, and DOE/EPA references.
Five relevant guides link to and from the page. Discovery links also appear in
the homepage footer, resources hub, three solution pages, and companion asset
inventory page. Demo and trial CTAs use the existing forms and acquisition logic.

The workbook has Task register (ten blank entry rows), Review areas (eight
prompts), Example (three fictional records), Field guide, and Start here tabs.
Each occurrence gets its own Task ID linked to a stable Asset ID. Fields cover
the responsible owner, task and completion standard, schedule basis, manual
dates, status, completion evidence, findings, corrective follow-up, and review.
Completed records are retained rather than overwritten by the next occurrence.

Native tables, filters, frozen headings and identifiers, a Status dropdown,
date formats, and conditional formatting support entry and review. Unfinished
named tasks have red past-due dates and amber dates from today through day seven;
Completed rows are muted, and Not applicable tasks have no date warning. Dates
are manual; the file does not calculate intervals or send notifications. Teams
must confirm service scope, timing, access, and required inspection programs
using equipment instructions, qualified advice, and applicable requirements.

`src/data/maintenanceChecklist.js` owns the page and workbook content.
`scripts/spreadsheets/create-maintenance-checklist.mjs` regenerates the XLSX using
bundled Node and Artifact Tool through the local ignored package junction. It
exports a conversation-local copy under ignored `outputs`, reopens it, verifies
the five tabs and values, checks table extension in memory, scans for errors,
and renders every tab. A separate in-memory input test verified red, amber, and
completed formatting. Exported XML was inspected for panes, validation,
conditional rules, table ranges, and cached errors. Native Excel UI verification
was unavailable; the earlier native app launch stalled. Extending rows in a
spreadsheet app requires checking validation, formats, and rule coverage.

Render publishes the committed file at
`/templates/predictaf-multifamily-preventive-maintenance-checklist.xlsx`; its build
does not require Artifact Tool. Two exact page rewrites were saved in Render,
bringing the main site's count to 64. No broad fallback was added. Generated
initial HTML includes the canonical, title, description, breadcrumb, and
WebPage/DigitalDocument download metadata. The sitemap contains 24 public pages.

Before deployment, the production build, targeted ESLint, and all 13 regression
tests passed. Render deployment `dep-dcpg9cvb9u1s738ehqug` is live. All 35 hosting
checks passed, including both XLSX downloads with correct MIME types and exact
source-file matches. Chrome's downloaded checklist also matched the verified
16,788-byte workbook. Both page path variants, all five reciprocal guide links,
six discovery links, the 24-page sitemap, and missing page/file 404s passed.

Desktop and 390px mobile browser checks passed with no console errors. Document
content and scroll widths were both 375px; only the preview table scrolls
horizontally. Keyboard scrolling and FAQ expansion worked. Demo and trial links
opened the existing forms. Production verification is recorded in
`maintenance-checklist-verification.json`. No real leads or accounts were created.
Search engine submission remains a separate follow-up.
