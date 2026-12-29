export const inventoryTemplate = {
  path: '/asset-inventory-template',
  download: '/templates/predictaf-building-asset-inventory.xlsx',
  title: 'Building Asset Inventory Template (Excel) | Predictaf',
  description: 'Download a free building asset inventory spreadsheet with blank records, examples, and field definitions for multifamily, HOA, and facility maintenance teams.',
  guides: ['building-asset-inventory', 'preventive-maintenance-guide', 'apartment-building-maintenance-checklist', 'inspection-work-orders', 'capital-planning-guide'],
};

// One definition owns the website preview and downloadable workbook structure.
export const inventoryFields = [
  ['Asset ID', 'Use a unique, stable identifier. Keep it when the asset moves or the maintenance owner changes.'],
  ['Asset name', 'Use a recognizable equipment or system name. Create separate records for individually maintained items.'],
  ['Property', 'Name the property or facility so records remain distinct across your portfolio.'],
  ['Location', 'Identify the building, floor, room, or equipment position precisely enough for another technician to find it.'],
  ['System', 'Group the asset by system, such as HVAC, plumbing, electrical, or building envelope.'],
  ['Manufacturer', 'Copy from the nameplate or verified documentation. Leave unknown information blank.'],
  ['Model', 'Record the exact model as text, including leading zeros where present.'],
  ['Serial number', 'Record the serial number as text. Do not use it as a substitute for your stable Asset ID.'],
  ['In-service date', 'Enter a verified installation or commissioning date. Leave it blank when unknown.'],
  ['Warranty end', 'Record the verified warranty end date. Retain the document and check coverage terms separately.'],
  ['Condition observed', 'Select Unknown, No issue observed, Needs review, or Out of service. This is a dated observation, not a technical diagnosis.'],
  ['Observation date', 'Enter the date of the condition observation. Explain the finding in Notes or Follow-up action.'],
  ['Maintenance owner', 'Identify the role or person responsible for keeping recurring work organized.'],
  ['Service provider', 'Name the internal team or contractor responsible for service, where known.'],
  ['Maintenance task', 'Describe the next recurring task. Keep detailed multi-task schedules in a separate task or work-order system.'],
  ['Interval / trigger basis', 'Record the interval or trigger and its source, such as a specific manual, service recommendation, or applicable requirement.'],
  ['Last completed', 'Enter the actual completion date supported by the service record. A scheduled visit is not completion evidence.'],
  ['Next due', 'Enter the agreed next due date. Dates are manual inputs; the workbook does not calculate service intervals.'],
  ['Evidence / document link', 'Link to the manual, warranty, photo, inspection, or service record in your approved document system. Preserve access controls.'],
  ['Follow-up action', 'Describe the specific unresolved question or corrective action. Follow urgent hazard procedures outside this workbook.'],
  ['Follow-up owner', 'Identify who will resolve or review the follow-up action.'],
  ['Follow-up due', 'Enter the agreed follow-up date. Review open actions with the assigned owner.'],
  ['Record reviewed on', 'Enter the date someone last checked the asset record against available evidence.'],
  ['Notes', 'Record gaps, evidence sources, and useful context. Avoid resident personal information, passwords, and access codes.'],
];

export const inventoryExamples = [
  ['EX-HVAC-001', 'Common-area air-handling unit', 'Example Apartments', 'Building A / roof / AHU-1', 'HVAC', 'Example manufacturer', 'EX-AHU-01', '00001234', null, null, 'Needs review', '2026-12-15', 'Maintenance lead', 'Example HVAC contractor', 'Review filter and service requirements', 'Confirm interval using equipment manual', null, null, null, 'Review repeated comfort complaint against service history', 'Maintenance lead', null, '2026-12-15', 'Fictional example. Verify model, serial, dates, and task basis before use.'],
  ['EX-PLUMB-001', 'Domestic water booster pump', 'Example Apartments', 'Building A / ground-floor plant room', 'Plumbing', null, null, null, null, null, 'Unknown', null, 'Facilities manager', null, 'Confirm required recurring checks', 'Obtain manual and qualified service advice', null, null, null, 'Locate equipment documentation and confirm responsible provider', 'Facilities manager', null, null, 'Fictional example. Unknown fields are intentionally blank.'],
  ['EX-ROOF-001', 'Building B roof system', 'Example Community', 'Building B / roof', 'Building envelope', null, null, null, null, null, 'Needs review', '2026-12-16', 'Community manager', null, 'Review observation and arrange qualified assessment', 'Set scope and timing with appropriate provider', null, null, null, 'Review reported drainage concern with qualified provider', 'Community manager', null, '2026-12-16', 'Fictional example. A system-level record may have no equipment serial number.'],
];

export const inventoryFaqs = [
  ['What belongs in a building asset inventory?', 'Start with a stable asset ID, name, property, location, and system. Add verified equipment details, maintenance responsibility, dated observations, and links to supporting documents. Keep unknown fields blank and assign someone to resolve important gaps.'],
  ['Can I use this for an HOA or an apartment portfolio?', 'Yes. The Property and Location columns distinguish assets across communities or buildings. Define the scope and responsibility for common-area and individually owned assets before collecting records.'],
  ['Does the spreadsheet calculate maintenance dates or replacement costs?', 'No. Dates are manual inputs. Set service intervals from equipment instructions, operating conditions, qualified advice, and applicable requirements. The template does not calculate remaining useful life, reserve funding, or replacement costs.'],
  ['Can I upload this spreadsheet directly into Predictaf?', 'This is a planning template, not a guaranteed import format. Use a few representative records in the demo or trial, and confirm supported import options, field mapping, document access, and setup requirements with the Predictaf team.'],
];
