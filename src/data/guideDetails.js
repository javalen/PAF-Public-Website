// Original educational examples and checklists, with narrowly scoped references.
// References support general practice, not product claims or legal compliance.
export const GUIDE_UPDATED_ON = '2026-12-28';
export const guideSources = {
  doe: {
    title: 'U.S. Department of Energy: Operations and Maintenance Challenges and Solutions',
    url: 'https://www.energy.gov/cmei/femp/operations-and-maintenance-challenges-and-solutions',
    context: 'Background on balancing reactive, preventive, and predictive maintenance within a site-specific operations program.',
  },
  cmms: {
    title: 'U.S. Department of Energy: Operations & Maintenance Best Practices Guide, Release 3.0 (2010), chapter 4 (PDF)',
    url: 'https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf#page=45',
    context: 'The CMMS chapter covers needs assessment and maintenance records. Use it as a process reference, not a current vendor feature comparison.',
  },
  epa: {
    title: 'U.S. EPA: Moisture Control Guidance for Building Design, Construction and Maintenance',
    url: 'https://www.epa.gov/indoor-air-quality-iaq/moisture-control-guidance-building-design-construction-and-maintenance-0',
    context: 'Guidance for building professionals on moisture management across drainage, building assemblies, plumbing, and HVAC.',
  },
  cai: {
    title: 'Community Associations Institute: New guidance incorporates preventive maintenance and structural inspections',
    url: 'https://blog.caionline.org/new-reserve-study-standards/',
    context: 'Explains the relationship between reserve planning, preventive maintenance, and structural inspections. It is not a substitute for local requirements.',
  },
};

export const guideDetails = {
  'preventive-maintenance-guide': {
    exampleTitle: 'A recurring task that survives a staff change',
    example: 'A manager inherits a pool pump listed in a spreadsheet as “serviced.” A more useful record identifies the pump, links its manual, names the service provider, and records the work completed and next task due. If a new manager takes over, they can follow the record without guessing what “serviced” meant.',
    checklistTitle: 'Checklist: set up the first recurring task',
    checklist: ['Select one asset with a clear owner and a known location.', 'Identify the task and interval from the equipment manual or qualified provider; record the source.', 'Write the completion evidence you expect, such as a service report or finding.', 'Assign responsibility and define how missed work is escalated.', 'Review the first completed task before expanding the program to similar assets.'],
    nextStep: 'Start with one shared system and use the HOA workflow to connect its recurring work to a longer-term planning record.',
    sources: ['doe'],
  },
  'apartment-building-maintenance-checklist': {
    exampleTitle: 'A stain becomes a tracked follow-up',
    example: 'During a common-area walkthrough, a team member notices a ceiling stain. The record identifies the exact location, observation date, photograph, and assigned follow-up. A qualified provider investigates the source. Closing the task includes the findings and corrective work, while unresolved conditions remain visible for another review.',
    checklistTitle: 'Checklist: prepare a property walkthrough',
    checklist: ['Define the accessible areas and shared assets within the walkthrough scope.', 'List visible observations to record, including leaks, damage, drainage concerns, and access problems.', 'Record each finding separately with a location, date, and evidence.', 'Identify who receives urgent findings through the property’s established procedures.', 'Assign follow-up work and verify the resolution instead of treating a checked box as proof of repair.'],
    nextStep: 'Use the HOA maintenance page for a shared-asset workflow, or the reserve-planning page when repeat findings raise replacement questions.',
    sources: ['epa'],
  },
  'cmms-for-property-managers': {
    exampleTitle: 'Use the same scenario in every vendor demonstration',
    example: 'Give each vendor a fictional air-handling unit and a sample inspection finding. Ask your maintenance lead to follow the finding into assignment, completion, and asset history. Record which steps were demonstrated, which need configuration, and which remain unconfirmed. This produces a useful comparison without assuming that every product supports the same workflow.',
    checklistTitle: 'Checklist: run a workflow-based evaluation',
    checklist: ['Choose a small set of representative assets and a realistic issue for each.', 'Ask the people doing the work to test the mobile and desktop experience.', 'Confirm roles, record visibility, and what happens when work remains overdue.', 'Request a sample export and an explanation of migration, support, and implementation effort.', 'Document the full quoted cost and confirm required integrations in writing before choosing a product.'],
    nextStep: 'Compare the HOA operations and reserve-planning workflows, then bring your own evaluation scenario to a Predictaf demo.',
    sources: ['cmms'],
  },
  'hvac-maintenance-schedule': {
    exampleTitle: 'Two units may need different schedules',
    example: 'A property has one unit serving a frequently occupied common room and another serving a lightly used space. Rather than copy one generic schedule, the team gathers each manual, operating context, and service history for its HVAC provider. The agreed tasks and intervals are recorded per asset, with a review when operating conditions change.',
    checklistTitle: 'Checklist: review an HVAC maintenance schedule',
    checklist: ['Identify the exact equipment and collect its current maintenance instructions.', 'Record usage, location, environmental conditions, and relevant service findings.', 'Separate staff observations from work that requires a qualified HVAC technician.', 'Have the provider confirm tasks, intervals, and the triggers for earlier assessment.', 'Keep service reports and outstanding findings connected to the equipment record.'],
    nextStep: 'Connect HVAC service evidence to daily maintenance and to the assumptions reviewed during reserve planning.',
    sources: ['doe', 'epa'],
  },
  'building-asset-inventory': {
    exampleTitle: 'An asset record with a useful unknown',
    example: 'The team can read a pump’s model and serial number but cannot verify its installation date. Record the date as unknown and assign a document search rather than inventing an age. Attach the nameplate photo and service report. If a later invoice establishes the date, record the evidence and when the inventory was corrected.',
    checklistTitle: 'Checklist: make an asset record usable',
    checklist: ['Give the asset a unique ID and a location someone else can find.', 'Record who is responsible for maintenance and document the scope.', 'Separate verified facts from estimates, with evidence and a review date.', 'Link manuals, warranties, inspections, service records, and available photographs.', 'Identify missing information and assign an owner to resolve it before relying on planning assumptions.'],
    nextStep: 'Use the same inventory as the starting point for HOA maintenance and the evidence behind reserve-planning discussions.',
    sources: ['cmms', 'cai'],
  },
  'reactive-preventive-predictive-maintenance': {
    exampleTitle: 'Match the method to the decision',
    example: 'Replacing a failed decorative lamp is reactive work. Scheduling a manufacturer-specified service task is preventive work. Having a qualified specialist interpret a changing condition measurement can support a condition-based intervention. These are illustrative approaches, not claims that every asset needs sensors or that Predictaf automatically predicts a failure.',
    checklistTitle: 'Checklist: choose an approach for one asset',
    checklist: ['Describe the consequence of failure and the response required.', 'Identify required or manufacturer-specified service before choosing a strategy.', 'Check whether useful condition information exists and who can interpret it.', 'Assign a person and process to act on an abnormal finding.', 'Review actual faults and maintenance history before changing the approach.'],
    nextStep: 'See how operational records connect with reserve planning, while keeping forecasts and replacement assumptions open to review.',
    sources: ['doe'],
  },
  'capital-planning-guide': {
    exampleTitle: 'Prepare a roof assumption for board review',
    example: 'A board receives a roof repair report while preparing its next budget. Instead of changing the replacement year immediately, the manager gathers the existing reserve assumption, inspection evidence, project scope, and available cost information. The reserve provider reviews the inputs. The board records which assumptions changed, why, and which questions still need an answer.',
    checklistTitle: 'Checklist: assemble the reserve-planning review pack',
    checklist: ['Identify the study version, assessment date, component scope, and responsible advisers.', 'Check which maintenance and inspection records are new since that baseline.', 'List timing and cost assumptions with their sources, dates, and uncertainties.', 'Bring the reserve balance and contribution information needed for professional financial review.', 'Document decisions, unresolved questions, and the next review; confirm applicable obligations with local advisers.'],
    nextStep: 'Explore the reserve-planning workflow, then connect its assumptions to the asset and maintenance evidence collected by your HOA team.',
    sources: ['cai'],
  },
  'predictaf-vs-spreadsheets': {
    exampleTitle: 'Try a small migration before replacing every file',
    example: 'A team keeps separate files for assets, contractor visits, and board questions. Select a few assets and map the related entries into one trial workflow. Compare whether another team member can find the last repair, the next task, and the supporting document. Keep the original files available until the team validates the new record.',
    checklistTitle: 'Checklist: assess the transition',
    checklist: ['Name the problem you want to solve, such as duplicate records or missed follow-up.', 'Choose a representative sample and define the fields you need to retain.', 'Remove duplicates carefully and keep a source-file reference during validation.', 'Test permissions, exports, and the handoff to another staff member.', 'Compare the ongoing recordkeeping effort with implementation and subscription costs using your own observations.'],
    nextStep: 'Use HOA maintenance and reserve-planning workflows as concrete tests of whether a connected record improves your current process.',
    sources: ['cmms'],
  },
  'predictaf-vs-property-management-software': {
    exampleTitle: 'Define the handoff between two systems',
    example: 'A community receives a maintenance request through its resident platform. Before adopting another tool, the manager decides where the original request stays, where the equipment work is recorded, and who updates the requester. Test the handoff and any export or integration separately. An agreed process is necessary even when both products offer work orders.',
    checklistTitle: 'Checklist: separate ownership and overlap',
    checklist: ['List resident, leasing, accounting, asset, maintenance, and planning responsibilities.', 'Assign a source of truth to each record type and name its owner.', 'Demonstrate any proposed handoff using a sample request and asset.', 'Confirm actual integration availability, configuration, cost, and support with the vendors.', 'Check how records can be exported and retained if the operating setup changes.'],
    nextStep: 'Review Predictaf’s HOA maintenance and reserve-planning pages for its physical-asset focus, then confirm your required workflows in a demo.',
    sources: ['cmms'],
  },
  'inspection-work-orders': {
    exampleTitle: 'Close the finding, not just the work order',
    example: 'An inspection records recurring water near a common-area doorway. The work order includes the location, observation, and photographs so the assigned provider can investigate. Completion records describe what was found and changed. If the observation recurs, link the new finding to the previous work instead of losing the history in another disconnected task.',
    checklistTitle: 'Checklist: hand a finding to the next person',
    checklist: ['Identify the asset or precise location and record the observation date.', 'Describe what was observed without presenting an unverified diagnosis as fact.', 'Set responsibility, priority, and the target follow-up using your established procedures.', 'Attach the evidence needed by the assigned technician or qualified provider.', 'Verify the result, keep unresolved actions visible, and review recurring findings for planning implications.'],
    nextStep: 'Follow the HOA maintenance workflow for corrective work, then use recurring findings as evidence for reserve-planning review.',
    sources: ['cmms', 'epa'],
  },
};
