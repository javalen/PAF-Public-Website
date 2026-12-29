# Template distribution branding

Initial branding commit: `0d3b4cf`, revised in `8a56439` to the user's chosen
lighter blue P icon with windows, without the wordmark. The user requested the Predictaf logo and a brief
message about using connected records instead of passing spreadsheet copies
around, applied to the distributed templates.

Both public Excel files now open on Start here as the first sheet. Its top
section embeds the approved blue P icon and displays:

> Keep one shared record instead of passing spreadsheet copies around. Predictaf
> connects assets, inspections, work orders, and service history so your team can
> follow the same context from finding to resolution.

The setup instructions and existing demo/trial links remain on the same sheet.
Record tables, field definitions, examples, dropdowns, and maintenance date
formatting remain intact. The public download URLs are unchanged. This revision
supersedes the tab order and workbook hashes in earlier rollout evidence.

`scripts/spreadsheets/template-branding.mjs` shares the message and logo placement
between builders. `scripts/spreadsheets/assets/predictaf-p-blue.svg` preserves the
existing control-panel icon chosen for the distributions. Bundled Sharp converts
it to PNG for Excel compatibility without redrawing the logo. Render serves the committed
XLSX files and does not require the authoring packages.

Both builders reopened the saved files and checked the first-sheet order,
benefits message, original record content, and moved demo/trial link formulas.
Rendered previews of both first sheets were reviewed for readability and logo
placement. Saved XLSX archives contain an embedded PNG and Start here first.
The production build, all 14 regression tests, and targeted lint passed.
Native Excel UI verification remains unavailable following the earlier native
launch failure. Live file integrity results are recorded in
`template-distribution-branding-verification.json`.

Both final downloads were verified live with the spreadsheet MIME type and exact
matches to the approved local files: 25,772 bytes for the asset inventory and
28,641 bytes for the preventive maintenance checklist. All 36 hosting checks
passed, including both downloads, public pages, domain redirects, and real 404s.
