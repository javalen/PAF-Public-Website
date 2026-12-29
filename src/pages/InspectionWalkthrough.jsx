import { useState } from 'react';
import { inspectionWalkthrough, inspectionSteps, inspectionFaqs } from '../data/inspectionWalkthrough.js';
import { resources } from '../data/resources.js';
import './Home.css';
import './Resources.css';
import './Solution.css';
import './InspectionWalkthrough.css';

export default function InspectionWalkthrough() {
  const [active, setActive] = useState(0);
  const step = inspectionSteps[active];
  return <div className="reserve-site solution-site walkthrough-site">
    <header className="resource-header"><a href="/" aria-label="Predictaf home">Predictaf</a><nav aria-label="Main navigation"><a href="/multifamily-cmms">Multifamily CMMS</a><a href="/reserve-planning">Reserve planning</a><a href="/resources">Resources</a></nav></header>
    <main>
      <section className="solution-hero"><div className="resource-content">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources">Resources</a> / Inspection to work order</nav>
        <p className="reserve-kicker">A practical workflow for property teams</p><h1>From inspection finding to reviewed work order</h1>
        <p className="resource-answer">A useful inspection records the finding. A useful work order gives someone enough context to act, then leaves evidence of what happened. Follow the handoff from observation to assignment, completed work, review, and asset history in Predictaf.</p>
        <div className="solution-actions"><a className="solution-primary" href="#example-walkthrough">Follow the example</a><a href="/explore-demo">Explore a demo →</a></div>
        <p className="resource-byline">The example is fictional. It illustrates the handoff and evidence to retain, rather than a live product screen or an equipment service procedure.</p>
      </div></section>
      <div className="resource-content">
        <nav className="resource-jump-links" aria-label="On this page"><a href="#example-walkthrough">Example walkthrough</a><a href="#workflow-steps">Detailed steps</a><a href="#review-checklist">Closure checklist</a><a href="#workflow-questions">Questions</a></nav>
        <section id="example-walkthrough" aria-labelledby="example-heading"><p className="reserve-kicker">Try the handoff</p><h2 id="example-heading">Water is reported near an air-handling unit. What happens next?</h2><p>Explore six stages of the same fictional finding. The example separates the observation from a diagnosis and keeps unresolved work visible.</p>
          <nav className="walkthrough-stage-nav" aria-label="Example stages">{inspectionSteps.map((item, index) => <button type="button" key={item.id} aria-controls="walkthrough-example" aria-current={index === active ? 'step' : undefined} onClick={() => setActive(index)}>{index + 1}. {['Record', 'Review', 'Assign', 'Document', 'Validate', 'Learn'][index]}</button>)}</nav>
          <div className="walkthrough-example" id="walkthrough-example" role="region" aria-label="Selected example stage"><p className="reserve-kicker" role="status">Step {active + 1} of {inspectionSteps.length}</p><h3>{step.title}</h3><p><strong>Responsible role:</strong> {step.owner}</p><dl>{step.example.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p><strong>Ready for the next handoff:</strong> {step.handoff}</p><div className="walkthrough-controls"><button type="button" disabled={active === 0} onClick={() => setActive(index => index - 1)}>Previous stage</button><button type="button" disabled={active === inspectionSteps.length - 1} onClick={() => setActive(index => index + 1)}>Next stage</button></div></div>
          <p className="resource-byline">This example does not submit data or change any records. The complete workflow appears below, including when JavaScript is unavailable.</p>
        </section>
        <section id="workflow-steps"><h2>The inspection-to-work-order workflow</h2>{inspectionSteps.map((item, index) => <section className="walkthrough-step" key={item.id} id={'step-' + item.id} aria-labelledby={'heading-' + item.id}><p className="reserve-kicker">Step {index + 1} / {item.owner}</p><h3 id={'heading-' + item.id}>{item.title}</h3><p>{item.action}</p><div className="walkthrough-product"><h4>In Predictaf</h4><p>{item.product}</p></div><p><strong>Handoff:</strong> {item.handoff}</p></section>)}</section>
        <section className="resource-checklist" id="review-checklist"><h2>Before treating the work as resolved</h2><ol><li>Confirm the correct asset or location and preserve the inspection reference.</li><li>Compare the work performed with the agreed scope and completion standard.</li><li>Retain who performed the work, when it was completed, and the supporting evidence.</li><li>Check that unresolved findings have a separate action, owner, and agreed target date.</li><li>Complete the required review and leave an understandable record for the next person.</li></ol><p>Use your property’s urgent hazard procedures when appropriate. Neither this walkthrough nor a closed ticket certifies compliance or establishes equipment condition or remaining life.</p></section>
        <section className="walkthrough-resources"><h2>Prepare the records before the handoff</h2><div className="resource-grid"><a className="resource-card" href="/asset-inventory-template"><h3>Building asset inventory template</h3><p>Start with stable Asset IDs, precise locations, ownership, and document references.</p><span>Get the free Excel template →</span></a><a className="resource-card" href="/multifamily-preventive-maintenance-checklist"><h3>Multifamily preventive maintenance checklist</h3><p>Define task occurrences, responsibility, schedule basis, completion evidence, and follow-up.</p><span>Get the free Excel checklist →</span></a></div><p><a href="/reserve-planning">See how service history supports reserve planning →</a></p></section>
        <section className="aeo-faq" id="workflow-questions"><h2>Questions about inspection follow-up</h2>{inspectionFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <section><h2>Related guides</h2><div className="resource-grid">{inspectionWalkthrough.guides.map(slug => resources.find(item => item.slug === slug)).map(guide => <a className="resource-card" key={guide.slug} href={'/resources/' + guide.slug}><h3>{guide.title}</h3><p>{guide.answer}</p><span>Read the guide →</span></a>)}</div></section>
        <aside className="resource-cta"><h2>Walk through a finding with your own team.</h2><p>Bring a representative asset, inspection observation, proposed work scope, and completion standard. Confirm the assignment, evidence, and validation workflow with the people who will use it.</p><div className="solution-actions"><a href="/explore-demo">Explore a demo →</a><a href="/register">Start a trial →</a></div></aside>
      </div>
    </main>
    <footer className="resource-header"><a href="/">Predictaf home</a><a href="/about">About Predictaf</a><a href="/support">Support</a><a href="/privacy">Privacy</a></footer>
  </div>;
}
