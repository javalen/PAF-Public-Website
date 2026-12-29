export { inspectionWalkthrough } from './inspectionWalkthroughMetadata.js';

export const inspectionSteps = [
  {
    id: 'capture', title: 'Record the finding against an asset or location', owner: 'Inspector or field team',
    action: 'Record the observation date, exact location, asset identifier where known, and what you observed. Keep photographs and relevant inspection context with the record. Separate what you saw from a diagnosis that still needs investigation.',
    product: 'Use the facility’s Inspections area to review inspection schedules, assigned personnel, required checks, and recorded findings. Confirm the right facility and system before arranging follow-up.',
    example: [['Asset / location', 'EX-AHU-001 / Building A mechanical room'], ['Observation', 'Water visible on the floor near the air-handling unit. Source not yet established.'], ['Evidence', 'Fictional inspection record EX-INSP-017 and dated location photos']],
    handoff: 'A dated, locatable finding with evidence and a clear statement of what remains unknown.',
  },
  {
    id: 'review', title: 'Review urgency, scope, and responsibility', owner: 'Property manager or maintenance lead',
    action: 'Review the finding against your property’s escalation procedures. Decide who should investigate, what access or qualifications are required, and when the next action is due. Use established emergency procedures for urgent hazards rather than waiting for a ticket.',
    product: 'Confirm the facility context, the responsible team or provider, and the appropriate ticket type and priority. A priority label supports your process; it does not replace a technical or safety assessment.',
    example: [['Next action', 'Arrange qualified investigation of the reported water.'], ['Responsible role', 'Maintenance lead coordinates the appropriate provider.'], ['Priority / timing', 'Set by the team after reviewing site conditions and escalation procedures.']],
    handoff: 'An agreed investigation or work scope, responsible owner, and target date.',
  },
  {
    id: 'assign', title: 'Create and assign the work ticket', owner: 'Manager or dispatcher',
    action: 'Carry the original finding into the work description, along with the location, evidence reference, access instructions, and completion standard. Preserve the inspection reference so the technician can trace why the work was requested.',
    product: 'In the facility’s Tickets tab, choose Add Ticket. Review Location, Description, Type, Assigned To, Priority, and Due Date, plus the applicable fields for your workflow. Add relevant images or comments. Enable Validate when your process requires review before closure.',
    example: [['Work description', 'Investigate water near EX-AHU-001. Refer to inspection EX-INSP-017 and record findings before proposing corrective work.'], ['Assignment', 'Named qualified provider or responsible team member, confirmed before dispatch.'], ['Completion standard', 'Record findings, work performed, verification evidence, and any unresolved action.']],
    handoff: 'An assigned ticket with sufficient context for the person doing the work. This example does not assume automatic conversion or a universal import/linking feature.',
  },
  {
    id: 'complete', title: 'Record the work and remaining issues', owner: 'Assigned technician or provider',
    action: 'Document what was investigated, what was found, what work was performed, and who performed it. Retain the relevant service report and completion evidence. Identify any unresolved issue or work outside the agreed scope instead of implying the whole problem is resolved.',
    product: 'Use the ticket’s comments, images, and work details to retain the service context. Update its status to reflect the actual progress. When work is ready for review, Work Completed and Closed are distinct states in a validation workflow.',
    example: [['Service record', 'Provider records the investigation, findings, and any corrective work against EX-AHU-001.'], ['Evidence to retain', 'Dated report and the agreed verification record.'], ['Open follow-up', 'Assign any unresolved issue separately, with an owner and target date.']],
    handoff: 'A completion record that a reviewer can assess, including anything still open.',
  },
  {
    id: 'validate', title: 'Review the evidence before closing', owner: 'Designated reviewer',
    action: 'Compare the completed work with the original scope and completion standard. Check the evidence, unresolved findings, and follow-up assignments. Request further work if the standard has not been met.',
    product: 'When Validate is enabled, Work Completed awaits review. Approval closes the ticket; rejection returns the work for correction. With validation disabled, a ticket marked Work Completed can close without that extra approval step. Confirm permissions and the applicable workflow during setup.',
    example: [['Review question', 'Does the evidence address the reported condition and agreed investigation or repair scope?'], ['If incomplete', 'Return for correction or clarification and keep the unresolved action visible.'], ['If accepted', 'Close the reviewed ticket while retaining the original finding and service evidence.']],
    handoff: 'An accepted resolution or an explicit return for further work. A status change alone is not proof that the physical issue was resolved.',
  },
  {
    id: 'history', title: 'Use the history in the next planning review', owner: 'Maintenance lead and planning team',
    action: 'Look for repeat findings and repairs against the same asset. Review whether the maintenance scope, monitoring, or replacement assumptions need further attention. Keep the evidence behind any changed assumption available to reviewers.',
    product: 'Predictaf connects asset operations with system-level and facility-level Reserve Studies. Use service history as context for human review of condition, timing, scope, and funding assumptions. A closed ticket alone does not establish remaining useful life or an approved capital-plan change.',
    example: [['Review trigger', 'A similar finding recurs against EX-AHU-001.'], ['Planning input', 'Inspection history, service findings, and qualified advice.'], ['Decision', 'People review the assumptions and approve any required plan changes.']],
    handoff: 'A traceable planning discussion grounded in maintenance evidence.',
  },
];

export const inspectionFaqs = [
  ['Is a recorded inspection finding the same as a work order?', 'No. The finding records what was observed. The work order organizes the next action, its owner, timing, and completion evidence. Keep the original finding identifiable when the work moves to a ticket.'],
  ['Does every inspection automatically create a ticket?', 'This walkthrough describes a team-reviewed handoff. Confirm any automatic ticket creation, record linking, or integration you need during the demo or setup. Do not assume every recorded finding creates corrective work automatically.'],
  ['What is the difference between Work Completed and Closed?', 'With Validate enabled in the ticket workflow, Work Completed awaits review. Acceptance closes the ticket; rejection returns it for correction. With validation disabled, Work Completed can close without that extra review. Confirm your configuration and permissions.'],
  ['How does this help reserve planning?', 'Repeated findings and completed repairs provide context for reviewing an asset’s condition and replacement assumptions. Technical judgment and funding decisions still require the appropriate people. The maintenance record is evidence for that discussion, not a reserve recommendation by itself.'],
  ['What should we bring to a Predictaf demo or trial?', 'Bring a representative asset, a dated finding, a proposed work scope, and a definition of acceptable completion evidence. Ask your maintenance lead and reviewer to follow the handoff, including what happens when work is incomplete.'],
];
