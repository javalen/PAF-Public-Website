export const maintenanceTemplate = {
  path: '/multifamily-preventive-maintenance-checklist',
  download: '/templates/predictaf-multifamily-preventive-maintenance-checklist.xlsx',
  title: 'Multifamily Preventive Maintenance Checklist (Excel) | Predictaf',
  description: 'Download a free multifamily preventive maintenance checklist with task owners, schedule sources, completion evidence, and follow-up records for apartment teams.',
  guides: ['preventive-maintenance-guide', 'apartment-building-maintenance-checklist', 'hvac-maintenance-schedule', 'building-asset-inventory', 'inspection-work-orders'],
};

export const maintenanceFields = [
  ['Task ID', 'Assign a unique ID to each planned task occurrence. Preserve completed rows as history.'],
  ['Asset ID', 'Use the same stable identifier as your asset inventory. Add an area identifier for a location-based task.'],
  ['Property', 'Identify the apartment community or facility.'],
  ['Location', 'Record the building, floor, room, or equipment position.'],
  ['System / area', 'Group tasks by the system or area they serve.'],
  ['Task / completion standard', 'Define the work and the evidence that will show it is complete. Confirm technical scope with a qualified provider.'],
  ['Assigned owner', 'Identify the person or role responsible for arranging or performing the task.'],
  ['Interval / trigger', 'Record the approved interval or event trigger. The template supplies no universal maintenance frequency.'],
  ['Schedule basis', 'Record the manual section, qualified recommendation, or applicable requirement supporting the task and timing.'],
  ['Last completed', 'Enter the previous occurrence’s actual completion date when evidence is available. Leave unknown dates blank.'],
  ['Due date', 'Enter the agreed date for this occurrence. Dates are manual inputs and are not calculated from intervals.'],
  ['Status', 'Choose Needs setup, Planned, In progress, Awaiting follow-up, Completed, or Not applicable. Explain exclusions and unresolved findings.'],
  ['Completed on', 'Enter the actual completion date after the task’s defined standard has been met.'],
  ['Completed by', 'Name the person, role, or provider that performed the work.'],
  ['Evidence / record reference', 'Link to or identify the service report, work order, or dated observation in your approved records system.'],
  ['Findings', 'State what was found and what remains unresolved. A completed observation does not mean a reported defect has been repaired.'],
  ['Follow-up action', 'Describe the corrective work or review required. Use established urgent hazard procedures outside this workbook.'],
  ['Follow-up owner', 'Assign responsibility for the unresolved action.'],
  ['Follow-up due', 'Record the agreed date for the follow-up. Track corrective work separately until resolved.'],
  ['Reviewed by', 'Identify who checked the completion evidence and outstanding actions.'],
  ['Reviewed on', 'Record the date of that review. Do not mark a task Completed solely because its scheduled visit occurred.'],
];

export const maintenanceStatuses = ['Needs setup', 'Planned', 'In progress', 'Awaiting follow-up', 'Completed', 'Not applicable'];

// Review prompts, not service instructions or mandatory inspection frequencies.
export const maintenanceAreas = [
  ['HVAC and ventilation', 'Identify each maintained unit and confirm its service scope, filter requirements, and controls review with the equipment instructions and provider.', 'Equipment manual and qualified HVAC provider', 'Service report identifying the unit, work completed, and unresolved findings'],
  ['Plumbing and water systems', 'Review reports of leaks, drainage concerns, and equipment faults. Assign investigation and service to the appropriate provider.', 'Equipment instructions and qualified plumbing advice', 'Dated findings, location or asset ID, and corrective-work reference'],
  ['Roof, envelope, and drainage', 'Review accessible observations and previous water-entry reports. Arrange qualified assessment where needed without assuming roof access is safe.', 'Site-specific access plan and qualified building-envelope advice', 'Observation record and assessment or repair reference'],
  ['Common-area lighting and access', 'Record reported lighting, door, and access problems by location and arrange appropriate follow-up. Keep credentials out of the record.', 'Property procedures and qualified service advice', 'Location-specific observation and completion record'],
  ['Grounds and shared spaces', 'Review walking surfaces, drainage observations, and common-area damage within the agreed walkthrough scope.', 'Property procedures and site conditions', 'Dated walkthrough record with assigned follow-up actions'],
  ['Fire protection and other regulated systems', 'Confirm the responsible qualified provider, required inspection records, and next applicable service date. Use the required program for your jurisdiction and system.', 'Applicable requirements and qualified provider', 'Required inspection or service documentation and outstanding deficiencies'],
  ['Elevators and specialist equipment', 'Confirm service responsibility and required records with the specialist provider. Keep statutory inspections separate from routine observations.', 'Applicable requirements, equipment instructions, and specialist provider', 'Provider report, required records, and follow-up reference'],
  ['Seasonal and vacancy-related work', 'Review weather exposure, changing operating conditions, and planned turnover with the team before choosing tasks and timing.', 'Local conditions, equipment instructions, and property procedures', 'Approved task scope, responsible owner, and completion evidence'],
];

export const maintenanceExamples = [
  ['EX-PM-001', 'EX-HVAC-001', 'Example Apartments', 'Building A / roof / AHU-1', 'HVAC', 'Confirm filter service scope and required evidence', 'Maintenance lead', 'To be confirmed', 'Obtain equipment manual and provider recommendation', null, null, 'Needs setup', null, null, null, 'Fictional example. Scope and interval are not yet verified.', 'Confirm the schedule basis before scheduling', 'Maintenance lead', null, null, null],
  ['EX-PM-002', 'EX-PLUMB-001', 'Example Apartments', 'Building A / plant room', 'Plumbing', 'Review the reported leak and document the required corrective work', 'Facilities manager', 'Reported condition', 'Property issue record and qualified provider assessment', null, null, 'Awaiting follow-up', null, null, 'Example record: reported leak observation', 'Fictional example. A reported issue remains unresolved.', 'Arrange qualified investigation and record the outcome', 'Facilities manager', null, null, null],
  ['EX-PM-003', 'EX-AREA-001', 'Example Apartments', 'Courtyard / common walkway', 'Common-area lighting', 'Record visible lighting condition by location and retain the walkthrough record', 'Maintenance lead', 'Approved walkthrough schedule', 'Example property walkthrough procedure', null, '2026-12-15', 'Completed', '2026-12-15', 'Example maintenance team', 'Example record: courtyard walkthrough report dated 2026-12-15', 'Fictional example. No lighting issue observed within the agreed scope.', null, null, null, 'Example property manager', '2026-12-16'],
];

export const maintenanceFaqs = [
  ['How often should apartment preventive maintenance be scheduled?', 'There is no single interval for all apartment equipment. Use manufacturer instructions, operating conditions, qualified advice, and applicable requirements. Record the source for each task and review the schedule when conditions change.'],
  ['What is the difference between this checklist and the asset inventory?', 'The inventory identifies what you maintain and where its evidence lives. The checklist organizes task occurrences against those Asset IDs, including responsibility, timing, completion evidence, and follow-up. Keep both records connected.'],
  ['When should a checklist task be marked Completed?', 'Confirm that the defined work was performed, record who completed it and when, retain the evidence, and have the appropriate person review it. Track unresolved corrective actions separately. A checked observation does not establish that a defect was repaired.'],
  ['Does the workbook send reminders or calculate the next service date?', 'No. Dates are manual. Prepared rows highlight overdue and upcoming due dates using the spreadsheet app’s current date. There are no macros, notifications, or calculated service intervals. Check formatting and validation after extending the table.'],
  ['Can we import this into Predictaf?', 'This is a planning template rather than a guaranteed import format. Bring representative assets and tasks to the demo or trial, then confirm supported import options, field mapping, permissions, and setup with the Predictaf team.'],
];
