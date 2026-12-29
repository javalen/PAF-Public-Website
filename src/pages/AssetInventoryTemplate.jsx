import { inventoryTemplate, inventoryFields, inventoryExamples, inventoryFaqs } from '../data/assetInventory.js';
import { resources } from '../data/resources.js';
import './Home.css';
import './Resources.css';
import './Solution.css';
import './AssetInventoryTemplate.css';

export default function AssetInventoryTemplate() {
  return <div className="reserve-site solution-site inventory-template">
    <header className="resource-header"><a href="/" aria-label="Predictaf home">Predictaf</a><nav aria-label="Main navigation"><a href="/multifamily-cmms">Multifamily CMMS</a><a href="/hoa-maintenance">HOA maintenance</a><a href="/resources">Resources</a></nav></header>
    <main>
      <section className="solution-hero"><div className="resource-content">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources">Resources</a> / Asset inventory template</nav>
        <p className="reserve-kicker">Free Excel template</p>
        <h1>Building asset inventory template</h1>
        <p className="resource-answer">Create a shared record of the equipment and building systems your team maintains. This free spreadsheet helps multifamily, HOA, and facility teams organize asset identity, location, maintenance responsibility, and supporting evidence.</p>
        <div className="solution-actions"><a className="solution-primary" href={inventoryTemplate.download} download>Download the Excel template</a><a href="#template-preview">See what’s included</a></div>
        <p className="resource-byline">Excel (.xlsx). No email or account required. Includes a blank inventory, fictional examples, a field guide, and setup instructions.</p>
      </div></section>
      <div className="resource-content">
        <nav className="resource-jump-links" aria-label="On this page"><a href="#template-preview">Preview</a><a href="#how-to-use">How to use it</a><a href="#inventory-fields">Field guide</a><a href="#template-questions">Questions</a></nav>
        <section id="template-preview" aria-labelledby="preview-heading"><p className="reserve-kicker">What’s inside</p><h2 id="preview-heading">One asset per row. Enough context for the next person.</h2><p>The Inventory tab starts with ten blank entry rows and a filterable Excel table. The Example tab shows three fictional records without mixing them into your inventory. The Field guide explains all {inventoryFields.length} columns. Start here explains how to maintain and extend the file.</p>
          <div className="inventory-preview" role="region" aria-label="Example inventory preview, scroll horizontally" tabIndex={0}><table><caption>Selected fields from the fictional Example tab</caption><thead><tr>{['Asset ID', 'Asset name', 'Property', 'Location', 'Condition observed', 'Maintenance owner'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>{inventoryExamples.map(row => <tr key={row[0]}>{[0, 1, 2, 3, 10, 12].map(index => <td key={index}>{row[index]}</td>)}</tr>)}</tbody></table></div>
          <p className="resource-byline">These examples are not customer records or equipment-specific service instructions. Unknown details and dates remain blank.</p>
        </section>
        <section id="how-to-use"><h2>Build a useful inventory in four steps</h2><ol className="inventory-steps"><li><strong>Agree on scope and ownership.</strong> Start with a manageable area or system. Identify which assets your team maintains and who owns the master file.</li><li><strong>Assign stable IDs and verify locations.</strong> Use one row per maintainable asset or system. Check the nameplate and available documents rather than guessing missing details.</li><li><strong>Connect the evidence and the next action.</strong> Add document links, dated observations, and the responsible maintenance owner. Give each unresolved follow-up an owner and agreed due date.</li><li><strong>Review and maintain the record.</strong> Update completion dates from actual service evidence. Review gaps, keep retired assets identifiable, and store the master copy in a location with appropriate access controls.</li></ol>
          <p>Add rows from within the Excel table to keep records together. After extending it, check the filter range, date formats, and Condition observed dropdown. The workbook uses manual dates and has no macros or automatic reminders.</p>
        </section>
        <section id="inventory-fields"><h2>What to record for each asset</h2><p>You can start with identity, location, and responsibility, then add verified details as your team collects evidence.</p><dl className="inventory-field-guide">{inventoryFields.map(([field, definition]) => <div key={field}><dt>{field}</dt><dd>{definition}</dd></div>)}</dl></section>
        <section className="solution-example"><p className="reserve-kicker">From records to decisions</p><h2>Use service history to frame the next review.</h2><p>A recurring complaint against the same air-handling unit should lead the team back to the asset’s previous findings and completed work. The inventory identifies the unit and its evidence. Work orders capture what happened next. Together, those records can inform a separate replacement or capital-planning review.</p><p className="resource-byline">The template does not diagnose equipment, establish remaining useful life, certify compliance, or calculate reserve funding. Review technical and funding assumptions with the appropriate people.</p><p><a href="/reserve-planning">See how maintenance evidence supports reserve planning →</a></p></section>
        <section className="aeo-faq" id="template-questions"><h2>Questions about the asset inventory template</h2>{inventoryFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <section><h2>Guides to help you put the inventory to work</h2><div className="resource-grid">{inventoryTemplate.guides.map(slug => resources.find(item => item.slug === slug)).map(guide => <a className="resource-card" key={guide.slug} href={'/resources/' + guide.slug}><h3>{guide.title}</h3><p>{guide.answer}</p><span>Read the guide →</span></a>)}</div></section>
        <aside className="resource-cta"><h2>Bring a few representative assets to your next step.</h2><p>Explore how Predictaf connects asset records with inspections, preventive maintenance, and work orders. Confirm setup and field mapping with the team before moving a full inventory.</p><div className="solution-actions"><a href={inventoryTemplate.download} download>Download the Excel template</a><a href="/explore-demo">Explore a demo →</a><a href="/register">Start a trial →</a></div></aside>
        <p><a href="/multifamily-preventive-maintenance-checklist">Plan work against your assets with the multifamily preventive maintenance checklist →</a></p>
        <p><a href="/inspection-to-work-order">Follow an inspection finding through to reviewed work →</a></p>
      </div>
    </main>
    <footer className="resource-header"><a href="/">Predictaf home</a><a href="/about">About Predictaf</a><a href="/support">Support</a><a href="/privacy">Privacy</a></footer>
  </div>;
}
