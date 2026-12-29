import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

export const templateBenefits = 'Keep one shared record instead of passing spreadsheet copies around. Predictaf connects assets, inspections, work orders, and service history so your team can follow the same context from finding to resolution.';

export async function brandTemplate(sheet) {
  // Rasterize the existing wordmark for Excel compatibility, preserving its art.
  const logo = await sharp(await fs.readFile(path.join(process.cwd(), 'src/assets/predictaf-logo.svg'))).resize({ width: 1002 }).png().toBuffer();
  sheet.images.add({ blob: logo, contentType: 'image/png', anchor: { from: { row: 1, col: 1 }, extent: { widthPx: 250.5, heightPx: 60 } } });
  sheet.getRange('B2:B4').format.rowHeight = 22;
  sheet.getRange('B5').values = [[templateBenefits]];
  sheet.getRange('B5').format = { font: { name: 'Helvetica Neue', size: 10, color: '#10243B' }, wrapText: true, verticalAlignment: 'center', rowHeight: 48 };
}
