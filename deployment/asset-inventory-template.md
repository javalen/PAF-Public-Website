# Building asset inventory template

Source commit: `5f359db`. Page: https://www.predictaf.com/asset-inventory-template

The page provides an ungated Excel download, a fictional preview, 24 field
definitions, four setup steps, practical FAQs, and links to five related guides.
The homepage footer, resources hub, those five guides, and all three solution
pages link back. Demo and trial CTAs use the existing conversion flows and
acquisition tracking. No import compatibility or equipment-specific interval
is promised.

The workbook at `/templates/predictaf-building-asset-inventory.xlsx` has four tabs:
Inventory (ten blank rows), Example (three fictional records), Field guide, and
Start here. It uses native Excel tables and filters, frozen headers and the first
two asset columns, typed date formats, text identifiers, a condition dropdown, and
links to the template page, guide, demo, and trial. Dates are manual. The file has
no macros, calculated schedules, reminders, or reserve calculations.

`src/data/assetInventory.js` owns the field definitions and examples shared by the
page and workbook builder. To regenerate, run
`scripts/spreadsheets/create-asset-inventory.mjs` from the repo root using bundled
workspace Node and Artifact Tool packages. A local ignored `node_modules` junction
in that script directory provides package resolution. This is an authoring step;
Render deploys the committed public XLSX without needing Artifact Tool.

The builder exports to the conversation's ignored `outputs` directory, reopens
the saved XLSX, checks all four tabs and key values, tests table extension in
memory, and renders each tab for visual review. Exported XML was also inspected
for preserved panes, tables, dropdowns, hyperlink formulas, and cached errors.
The native Excel launch stalled, so native Excel UI behavior could not be checked.
Users should check validation and formatting when extending rows in their app.

The page is generated into initial HTML with its canonical, description,
WebPage/DigitalDocument encoding metadata, and resource breadcrumb. The sitemap
contains 23 public pages. Render's two exact rewrite additions serve clean and
trailing-slash paths from `/asset-inventory-template/index.html`, bringing the
rule count to 62. The XLSX is a real static file and needs no rewrite.

Production build, targeted ESLint, and all 12 regression tests passed before
deployment. Render deployment `dep-dcpg3keq1p3s73eg6gtg` is live. All 33 hosting
checks passed, including the download's correct MIME type and byte-for-byte
match with the verified workbook. The browser download also matched exactly.
Both path variants, five reciprocal guide links, all discovery links, the
23-page sitemap, and missing page/file 404s passed additional live checks.

Desktop and 390px mobile browser checks passed with no console errors. Mobile
content and document scroll widths were both 375px; only the preview table
scrolls horizontally. Keyboard scrolling and FAQ expansion worked. Demo and
trial links opened their existing forms. No production forms were submitted.
Detailed results are in `asset-inventory-template-verification.json`.
Search engine submission is separate follow-up work.
