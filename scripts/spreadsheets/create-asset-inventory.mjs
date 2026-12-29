// Run with the bundled workspace Node and a local node_modules junction to its
// packages. This authoring-only tool is not part of the Render build.
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import assert from 'node:assert/strict';
import { FileBlob, SpreadsheetFile, Workbook } from '@oai/artifact-tool';
import { inventoryFields, inventoryExamples, inventoryTemplate } from '../../src/data/assetInventory.js';
import { brandTemplate, templateBenefits } from './template-branding.mjs';

const repo = process.cwd();
const outputDir = path.join(repo, 'outputs', '01a2bdc6-2130-77b1-9e6d-7452be8866ae');
const filename = 'predictaf-building-asset-inventory.xlsx';
await fs.mkdir(outputDir, { recursive: true });
const workbook = Workbook.create({ defaultFont: 'Helvetica Neue' });
const start = workbook.worksheets.add('Start here');
const inventory = workbook.worksheets.add('Inventory');
const example = workbook.worksheets.add('Example');
const fieldGuide = workbook.worksheets.add('Field guide');
const headers = inventoryFields.map(([name]) => name);
const dateColumns = [8, 9, 11, 16, 17, 21, 22];
const choices = ['Unknown', 'No issue observed', 'Needs review', 'Out of service'];
const widths = [19, 30, 27, 39, 24, 24, 22, 22, 18, 18, 24, 19, 26, 29, 42, 47, 19, 19, 44, 55, 27, 19, 20, 62];

function formatRecords(sheet, rows, tableName) {
  const last = rows + 1;
  sheet.getRange('A1:X1').values = [headers];
  const range = sheet.getRange(`A1:X${last}`);
  range.format.font = { name: 'Helvetica Neue', size: 10, color: '#10243B' };
  range.format.verticalAlignment = 'center';
  range.format.rowHeight = 54;
  range.format.wrapText = true;
  sheet.getRange('A1:X1').format = {
    fill: '#EDF3F9', font: { name: 'Helvetica Neue', size: 10, bold: true, color: '#10243B' },
    wrapText: true, horizontalAlignment: 'center', verticalAlignment: 'center', rowHeight: 42,
  };
  widths.forEach((width, index) => sheet.getRangeByIndexes(0, index, last, 1).format.columnWidth = width);
  for (const index of [0, 6, 7]) sheet.getRangeByIndexes(1, index, rows, 1).setNumberFormat('@');
  for (const index of dateColumns) {
    const range = sheet.getRangeByIndexes(1, index, rows, 1);
    range.setNumberFormat('yyyy-mm-dd');
    range.format.horizontalAlignment = 'right';
  }
  sheet.getRange(`K2:K${last}`).dataValidation = { rule: { type: 'list', values: choices } };
  const table = sheet.tables.add(`A1:X${last}`, true, tableName);
  table.style = 'TableStyleLight9';
  table.showFilterButton = true;
  table.showBandedRows = false;
  sheet.showGridLines = true;
  sheet.freezePanes.freezeRows(1);
  sheet.freezePanes.freezeColumns(2);
  return table;
}
formatRecords(inventory, 10, 'BuildingAssets');
formatRecords(example, inventoryExamples.length, 'ExampleAssets');
const exampleRows = inventoryExamples.map(row => row.map((value, index) => value && dateColumns.includes(index) ? new Date(value + 'T00:00:00Z') : value));
example.getRange('A2:X4').values = exampleRows;

fieldGuide.getRange('A1:B25').format.font = { name: 'Helvetica Neue', size: 10, color: '#10243B' };
fieldGuide.getRange('A1:B25').format.wrapText = true;
fieldGuide.getRange('A1:B25').format.verticalAlignment = 'center';
fieldGuide.getRange('A1:A25').format.columnWidth = 29;
fieldGuide.getRange('B1:B25').format.columnWidth = 105;
fieldGuide.getRange('A1:B1').values = [['Field', 'What to record']];
fieldGuide.getRange('A2:B25').values = inventoryFields;
fieldGuide.getRange('A1:B1').format = { fill: '#EDF3F9', font: { bold: true }, horizontalAlignment: 'center', rowHeight: 26 };
fieldGuide.getRange('A2:B25').format.rowHeight = 42;
const guideTable = fieldGuide.tables.add('A1:B25', true, 'FieldDefinitions');
guideTable.style = 'TableStyleLight9';
guideTable.showFilterButton = true;
guideTable.showBandedRows = false;
fieldGuide.freezePanes.freezeRows(1);

start.showGridLines = false;
start.getRange('A1:C35').format.font = { name: 'Helvetica Neue', size: 10, color: '#10243B' };
start.getRange('A1:A35').format.columnWidth = 2;
start.getRange('B1:B35').format.columnWidth = 112;
start.getRange('C1:C35').format.columnWidth = 2;
start.getRange('B6').values = [['Predictaf building asset inventory']];
start.getRange('B6').format.font = { size: 14, bold: true };
start.getRange('B6').format.rowHeight = 27;
start.getRange('B6').format.borders = { bottom: { style: 'thin', color: '#CCD8E5' } };
start.getRange('B7').values = [['Start here']];
await brandTemplate(start);
const instructions = [
  [5, 'Set up your inventory', true],
  [6, 'Save a working copy in your approved shared location. Inventory starts blank. Example contains fictional records only. Field guide defines all 24 columns.'],
  [7, 'Agree on the asset scope and the person responsible for the master file. Use one row per asset or maintainable system, with a unique, stable Asset ID.'],
  [8, 'Start with ID, name, property, location, system, and maintenance owner. Copy equipment details from the nameplate or verified documents. Leave unknown details blank.'],
  [10, 'Maintain the evidence', true],
  [11, 'Condition observed describes a dated observation, not a diagnosis. Record the observation date and explain concerns in Notes or Follow-up action.'],
  [12, 'Dates are manual inputs. Set maintenance intervals from equipment instructions, operating conditions, qualified advice, and applicable requirements. Enter actual completion dates from evidence.'],
  [13, 'Link manuals, warranties, photos, and service records in your approved document system. Keep document access controls. Do not store passwords, access codes, or resident personal information here.'],
  [14, 'Assign each unresolved follow-up an owner and agreed due date. Follow established urgent hazard procedures outside this workbook. Update Record reviewed on when the record is checked.'],
  [16, 'Extend and review the file', true],
  [17, 'The Inventory table has ten prepared blank rows. Add rows within the Excel table. After extending, check the filter range, date formats, and Condition observed dropdown. Copy validation if your spreadsheet app does not extend it.'],
  [18, 'Keep asset IDs stable. Preserve a record of retired or replaced assets in your controlled archive. Use a separate task or work-order system for detailed multi-task schedules and completion history.'],
  [19, 'The workbook has no macros, calculated service dates, or automatic reminders. It does not calculate useful life, replacement cost, reserve funding, or compliance.'],
  [21, 'Use the records with Predictaf', true],
  [22, 'Bring a few representative assets to a demo or trial. This is a planning template, not a guaranteed import format. Confirm supported imports, field mapping, document permissions, and setup with the team.'],
];
for (const [row, text, heading] of instructions) {
  const cell = start.getRange(`B${row + 4}`);
  cell.values = [[text]];
  cell.format.wrapText = true;
  cell.format.verticalAlignment = 'center';
  cell.format.rowHeight = heading ? 24 : 44;
  if (heading) {
    cell.format.font.bold = true;
    cell.format.fill = '#EDF3F9';
    start.getRange(`A${row + 4}`).values = [['x']];
    start.getRange(`A${row + 4}`).format.font.color = '#CBD5E1';
  }
}
const links = [
  [24, 'Template and instructions', 'https://www.predictaf.com' + inventoryTemplate.path],
  [25, 'Building asset inventory guide', 'https://www.predictaf.com/resources/building-asset-inventory'],
  [26, 'Explore a demo', 'https://www.predictaf.com/explore-demo'],
  [27, 'Start a trial', 'https://www.predictaf.com/register'],
];
for (const [row, label, url] of links) {
  start.getRange(`B${row + 4}`).formulas = [[`=HYPERLINK("${url}","${label}")`]];
  start.getRange(`B${row + 4}`).format.font = { color: '#0755AF', underline: 'single' };
  start.getRange(`B${row + 4}`).format.rowHeight = 21;
}

workbook.recalculate();
const target = path.join(outputDir, filename);
await (await SpreadsheetFile.exportXlsx(workbook)).save(target);
const saved = await SpreadsheetFile.importXlsx(await FileBlob.load(target));
assert.equal(saved.worksheets.getSheetCount(), 4);
assert.deepEqual(Array.from({ length: 4 }, (_, index) => saved.worksheets.getItemAt(index).name), ['Start here', 'Inventory', 'Example', 'Field guide']);
assert.deepEqual(saved.worksheets.getItem('Inventory').getRange('A1:X1').values[0], headers);
assert.ok(saved.worksheets.getItem('Inventory').getRange('A2:X11').values.flat().every(value => value == null || value === ''));
assert.equal(saved.worksheets.getItem('Example').getRange('H2').values[0][0], '00001234');
assert.equal(saved.worksheets.getItem('Field guide').getRange('B25').values[0][0], inventoryFields[23][1]);
assert.equal(saved.worksheets.getItem('Start here').getRange('B30').formulas[0][0], '=HYPERLINK("https://www.predictaf.com/explore-demo","Explore a demo")');
assert.equal(saved.worksheets.getItem('Start here').getRange('B5').values[0][0], templateBenefits);
// Exercise table extension in memory without adding records to the deliverable.
const testTable = saved.worksheets.getItem('Inventory').tables.getItem('BuildingAssets');
testTable.rows.add(null, [Array.from({ length: 24 }, (_, index) => index === 0 ? 'TEST-011' : null)]);
assert.equal(testTable.rowCount, 11);
assert.equal(saved.worksheets.getItem('Inventory').getRange('A12').values[0][0], 'TEST-011');
console.log((await saved.inspect({ kind: 'match', searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!|#NULL!|#SPILL!|#CALC!', options: { useRegex: true, maxResults: 10 }, summary: 'Saved workbook error scan', maxChars: 1200 })).ndjson);
for (const [sheetName, range, name] of [['Inventory', 'A1:F5', 'inventory'], ['Example', 'A1:F4', 'example'], ['Field guide', 'A1:B8', 'fields'], ['Start here', 'A1:C31', 'instructions']]) {
  const preview = await workbook.render({ sheetName, range, scale: 1.5, format: 'png' });
  await fs.writeFile(path.join(outputDir, name + '-preview.png'), new Uint8Array(await preview.arrayBuffer()));
}
await fs.mkdir(path.join(repo, 'public', 'templates'), { recursive: true });
await fs.copyFile(target, path.join(repo, 'public', inventoryTemplate.download));
console.log('Verified and saved ' + target);
