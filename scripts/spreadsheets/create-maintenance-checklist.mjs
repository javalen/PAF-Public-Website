// Authoring only: run from the repo root with bundled Node and the Artifact Tool
// package junction used by create-asset-inventory.mjs. Render serves the saved XLSX.
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import assert from 'node:assert/strict';
import { FileBlob, SpreadsheetFile, Workbook } from '@oai/artifact-tool';
import { maintenanceTemplate, maintenanceFields, maintenanceStatuses, maintenanceAreas, maintenanceExamples } from '../../src/data/maintenanceChecklist.js';
import { guideSources } from '../../src/data/guideDetails.js';
import { brandTemplate, templateBenefits } from './template-branding.mjs';

const outputDir = path.join(process.cwd(), 'outputs', '01a2bdc6-2130-77b1-9e6d-7452be8866ae');
await fs.mkdir(outputDir, { recursive: true });
const workbook = Workbook.create({ defaultFont: 'Helvetica Neue' });
const start = workbook.worksheets.add('Start here');
const tasks = workbook.worksheets.add('Task register');
const areas = workbook.worksheets.add('Review areas');
const examples = workbook.worksheets.add('Example');
const fields = workbook.worksheets.add('Field guide');
const dateColumns = [9, 10, 12, 18, 20];

function baseTable(sheet, headers, rows, name, widths) {
  const last = rows + 1;
  const columns = headers.length;
  const range = sheet.getRangeByIndexes(0, 0, last, columns);
  range.format = { font: { name: 'Helvetica Neue', size: 10, color: '#10243B' }, wrapText: true, verticalAlignment: 'center', rowHeight: 60 };
  sheet.getRangeByIndexes(0, 0, 1, columns).values = [headers];
  widths.forEach((width, col) => sheet.getRangeByIndexes(0, col, last, 1).format.columnWidth = width);
  const table = sheet.tables.add(range.address, true, name);
  table.style = 'TableStyleLight9';
  table.showFilterButton = true;
  table.showBandedRows = false;
  sheet.getRangeByIndexes(0, 0, 1, columns).format = { fill: '#EDF3F9', font: { bold: true }, horizontalAlignment: 'center', rowHeight: 42 };
  sheet.freezePanes.freezeRows(1);
  return table;
}
function taskTable(sheet, rows, name) {
  const table = baseTable(sheet, maintenanceFields.map(([field]) => field), rows, name, [20, 20, 27, 36, 26, 62, 26, 31, 59, 19, 19, 25, 19, 29, 62, 61, 61, 28, 19, 29, 19]);
  sheet.freezePanes.freezeColumns(2);
  sheet.getRange(`A2:B${rows + 1}`).setNumberFormat('@');
  for (const col of dateColumns) {
    const range = sheet.getRangeByIndexes(1, col, rows, 1);
    range.setNumberFormat('yyyy-mm-dd');
    range.format.horizontalAlignment = 'right';
  }
  sheet.getRange(`L2:L${rows + 1}`).dataValidation = { rule: { type: 'list', values: maintenanceStatuses } };
  const due = sheet.getRange(`K2:K${rows + 1}`);
  due.conditionalFormats.addCustom('=AND(LEN(TRIM($A2))>0,COUNT($K2)=1,$K2>0,$K2<TODAY(),$L2<>"Completed",$L2<>"Not applicable")', { fill: '#FEE2E2', font: { color: '#991B1B', bold: true } });
  due.conditionalFormats.addCustom('=AND(LEN(TRIM($A2))>0,COUNT($K2)=1,$K2>=TODAY(),$K2<TODAY()+8,$L2<>"Completed",$L2<>"Not applicable")', { fill: '#FEF3C7', font: { color: '#854D0E' } });
  sheet.getRange(`A2:U${rows + 1}`).conditionalFormats.addCustom('=AND(LEN(TRIM($A2))>0,$L2="Completed")', { font: { color: '#64748B' } });
  return table;
}
taskTable(tasks, 10, 'MaintenanceTasks');
taskTable(examples, maintenanceExamples.length, 'ExampleMaintenanceTasks');
examples.getRange('A2:U4').values = maintenanceExamples.map(row => row.map((value, col) => value && dateColumns.includes(col) ? new Date(value + 'T00:00:00Z') : value));
baseTable(areas, ['System / area', 'Review prompt', 'Schedule source to confirm', 'Evidence to retain'], maintenanceAreas.length, 'MaintenanceReviewAreas', [35, 105, 72, 86]);
areas.getRange('A2:D9').values = maintenanceAreas;
baseTable(fields, ['Field', 'What to record'], maintenanceFields.length, 'MaintenanceFieldDefinitions', [34, 110]);
fields.getRange('A2:B22').values = maintenanceFields;
fields.getRange('A2:B22').format.rowHeight = 42;

start.showGridLines = false;
start.getRange('A1:C38').format.font = { name: 'Helvetica Neue', size: 10, color: '#10243B' };
start.getRange('A1:A38').format.columnWidth = 2;
start.getRange('B1:B38').format.columnWidth = 112;
start.getRange('C1:C38').format.columnWidth = 2;
start.getRange('B6').values = [['Predictaf multifamily preventive maintenance checklist']];
start.getRange('B6').format = { font: { size: 14, bold: true }, rowHeight: 27, borders: { bottom: { style: 'thin', color: '#CCD8E5' } } };
start.getRange('B7').values = [['Start here']];
await brandTemplate(start);
const notes = [
  [5, 'Define the work', true],
  [6, 'Task register starts with ten blank rows. Review areas contains eight planning prompts. Example contains three fictional records. Field guide defines all 21 columns. Save a working copy in your approved shared location.'],
  [7, 'Use one row for each task occurrence and assign a unique Task ID. Reuse the Asset ID from your inventory. For a location-based task, use a stable area identifier.'],
  [8, 'Confirm the scope, completion standard, assigned owner, interval or trigger, schedule basis, and due date before treating the work as ready. Use equipment instructions, qualified advice, and applicable requirements.'],
  [10, 'Complete and review', true],
  [11, 'Record who performed the task, the actual completion date, evidence reference, findings, reviewer, and review date. Mark Completed only after the agreed standard and review are met. A scheduled visit alone is not completion evidence.'],
  [12, 'A completed observation does not mean a defect has been repaired. Give unresolved corrective work a follow-up action, owner, and agreed due date, and track it separately until reviewed and resolved. Follow urgent hazard procedures outside this workbook.'],
  [13, 'Keep completed rows as history. Create a new Task ID for the next occurrence. Do not overwrite the previous completion record with the next planned visit. Keep resident personal information, credentials, and access codes out of the file.'],
  [15, 'Use the prepared table', true],
  [16, 'Status choices are Needs setup, Planned, In progress, Awaiting follow-up, Completed, and Not applicable. Explain why a task is not applicable. All dates are manual inputs. The workbook does not calculate intervals or send reminders.'],
  [17, 'For named unfinished tasks, Due date highlights dates before today in red and today through seven days ahead in amber. Completed rows are muted; Not applicable tasks have no due-date warning. These rules use your spreadsheet app’s current date.'],
  [18, 'Add rows inside the Excel table. Copy date formats, Status validation, and conditional formatting from a prepared row if your app does not extend them. Check the filter range and a representative new row after extending.'],
  [20, 'Confirm the property-specific program', true],
  [21, 'Review areas are prompts, not equipment service instructions or mandatory inspection frequencies. Confirm safe access, qualified responsibilities, and required inspection programs separately. This workbook does not certify compliance or calculate useful life or reserve funding.'],
  [22, 'This is a planning template, not a guaranteed Predictaf import format. Bring representative assets and tasks to a demo or trial and confirm supported imports, field mapping, permissions, and setup.'],
];
for (const [row, text, heading] of notes) {
  const cell = start.getRange(`B${row + 4}`);
  cell.values = [[text]];
  cell.format = { wrapText: true, verticalAlignment: 'center', rowHeight: heading ? 24 : 52 };
  if (heading) {
    cell.format.font.bold = true;
    cell.format.fill = '#EDF3F9';
    start.getRange(`A${row + 4}`).values = [['x']];
    start.getRange(`A${row + 4}`).format.font.color = '#CBD5E1';
  }
}
const links = [
  [24, 'Checklist page and instructions', 'https://www.predictaf.com' + maintenanceTemplate.path],
  [25, 'Companion asset inventory template', 'https://www.predictaf.com/asset-inventory-template'],
  [26, 'Explore a demo', 'https://www.predictaf.com/explore-demo'],
  [27, 'Start a trial', 'https://www.predictaf.com/register'],
  [29, 'DOE maintenance program guidance', guideSources.doe.url],
  [30, 'EPA building moisture guidance', guideSources.epa.url],
];
for (const [row, label, url] of links) {
  start.getRange(`B${row + 4}`).formulas = [[`=HYPERLINK("${url}","${label}")`]];
  start.getRange(`B${row + 4}`).format.font = { color: '#0755AF', underline: 'single' };
  start.getRange(`B${row + 4}`).format.rowHeight = 21;
}
start.getRange('B36').values = [['DOE and EPA references support general program and moisture guidance. They do not endorse Predictaf or set equipment-specific intervals.']];
start.getRange('B36').format = { wrapText: true, rowHeight: 36 };

workbook.recalculate();
const target = path.join(outputDir, path.basename(maintenanceTemplate.download));
await (await SpreadsheetFile.exportXlsx(workbook)).save(target);
const saved = await SpreadsheetFile.importXlsx(await FileBlob.load(target));
assert.deepEqual(Array.from({ length: 5 }, (_, index) => saved.worksheets.getItemAt(index).name), ['Start here', 'Task register', 'Review areas', 'Example', 'Field guide']);
assert.deepEqual(saved.worksheets.getItem('Task register').getRange('A1:U1').values[0], maintenanceFields.map(([field]) => field));
assert.ok(saved.worksheets.getItem('Task register').getRange('A2:U11').values.flat().every(value => value == null || value === ''));
assert.equal(saved.worksheets.getItem('Review areas').getRange('A9').values[0][0], maintenanceAreas[7][0]);
assert.equal(saved.worksheets.getItem('Example').getRange('L4').values[0][0], 'Completed');
assert.ok(saved.worksheets.getItem('Start here').getRange('B30').formulas[0][0].includes('https://www.predictaf.com/explore-demo'));
assert.equal(saved.worksheets.getItem('Start here').getRange('B5').values[0][0], templateBenefits);
const table = saved.worksheets.getItem('Task register').tables.getItem('MaintenanceTasks');
table.rows.add(null, [Array.from({ length: 21 }, (_, index) => index === 0 ? 'TEST-011' : null)]);
assert.equal(table.rowCount, 11);
assert.equal(saved.worksheets.getItem('Task register').getRange('A12').values[0][0], 'TEST-011');
console.log((await saved.inspect({ kind: 'match', searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!|#NULL!|#SPILL!|#CALC!', options: { useRegex: true, maxResults: 10 }, summary: 'Saved checklist error scan', maxChars: 1000 })).ndjson);
for (const [sheetName, range, label] of [['Task register', 'A1:F4', 'tasks'], ['Review areas', 'A1:B5', 'areas'], ['Example', 'F1:L4', 'examples'], ['Field guide', 'A1:B8', 'fields'], ['Start here', 'A1:C36', 'instructions']]) {
  const preview = await workbook.render({ sheetName, range, scale: 1.2, format: 'png' });
  await fs.writeFile(path.join(outputDir, 'maintenance-' + label + '-preview.png'), new Uint8Array(await preview.arrayBuffer()));
}
// Visual input check on an in-memory copy; never save these test records.
const testSheet = saved.worksheets.getItem('Task register');
testSheet.getRange('A2:A4').values = [['OVERDUE-TEST'], ['UPCOMING-TEST'], ['COMPLETED-TEST']];
const today = new Date(); today.setHours(0, 0, 0, 0);
testSheet.getRange('K2:K4').values = [[new Date(today.getTime() - 86400000)], [new Date(today.getTime() + 2 * 86400000)], [new Date(today.getTime() - 86400000)]];
testSheet.getRange('L2:L4').values = [['Planned'], ['Planned'], ['Completed']];
saved.recalculate();
const warningPreview = await saved.render({ sheetName: 'Task register', range: 'K1:L4', scale: 2, format: 'png' });
await fs.writeFile(path.join(outputDir, 'maintenance-warning-check.png'), new Uint8Array(await warningPreview.arrayBuffer()));
await fs.copyFile(target, path.join(process.cwd(), 'public', maintenanceTemplate.download));
console.log('Verified and saved ' + target);
