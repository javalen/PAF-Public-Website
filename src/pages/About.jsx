import './Home.css';
import './Resources.css';
import './Solution.css';

const workflow = [
  ['Keep the evidence with the asset', 'Connect inspections, completed work orders, recurring faults, service reports, and supporting documents to the system they describe. A dated observation is useful context; it is not automatically a diagnosis.'],
  ['Review the system outlook', 'Bring that evidence into the system-level Reserve Study to review condition, remaining useful life, replacement timing, and cost assumptions. Distinguish verified facts from estimates and information that is still missing.'],
  ['See the facility impact', 'System-level Reserve Studies feed the facility-level Reserve Study. Review how a proposed component change affects the wider capital plan and funding discussion rather than considering it in isolation.'],
  ['Approve and preserve the explanation', 'Stage material changes for review, explain the evidence and assumptions behind them, and preserve snapshots of the plan. Keep a record of what changed so future reviewers can understand the decision.'],
];
const reviews = [
  ['Evidence and asset identity', 'The maintenance team or community manager checks that a record belongs to the correct asset, describes the work actually completed, and identifies unresolved findings. Missing or conflicting information needs follow-up before it supports a planning change.'],
  ['Condition and replacement assumptions', 'Appropriate qualified professionals assess technical findings and review useful-life, replacement-scope, and cost assumptions. Software recommendations and AI-generated explanations need checking against the underlying records; they do not establish a diagnosis or a failure date.'],
  ['Funding and official plan changes', 'Authorized managers, boards, owners, and their advisers review material changes, project priorities, and funding decisions within their responsibilities. The people with decision authority approve the official plan and any spending or contribution decisions.'],
  ['Requirements and professional scope', 'The association and its qualified advisers confirm applicable requirements, governing documents, inspection duties, and the scope of a formal reserve-study engagement. A software record or forecast does not by itself certify compliance or replace a required professional assessment.'],
];

export default function About() {
  return <div className="reserve-site solution-site">
    <header className="resource-header"><a href="/" aria-label="Predictaf home">Predictaf</a><nav aria-label="Main navigation"><a href="/hoa-maintenance">HOA maintenance</a><a href="/reserve-planning">Reserve planning</a><a href="/resources">Resources</a><a href="/about" aria-current="page">About</a></nav></header>
    <main>
      <section className="solution-hero"><div className="resource-content">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / About</nav>
        <p className="reserve-kicker">About Predictaf</p>
        <h1>Connect the work done today to the decisions ahead.</h1>
        <p className="resource-answer">Predictaf is preventive maintenance and facility management software that connects building assets, inspections, work orders, and service history with system-level and facility-level Reserve Studies.</p>
        <p className="resource-answer">We help HOA boards, community managers, and multifamily and commercial property teams bring operational evidence into capital planning—with the assumptions, review, and decisions kept visible.</p>
        <div className="solution-actions"><a className="solution-primary" href="/explore-demo">Explore the workflow →</a><a href="#human-review">See where human review is required ↓</a></div>
      </div></section>
      <div className="resource-content">
        <section aria-labelledby="purpose-heading"><p className="reserve-kicker">Why we connect operations and reserves</p><h2 id="purpose-heading">A completed work order should inform the next conversation.</h2><p>Maintenance teams collect information throughout the life of a building: what was inspected, what failed, what was repaired, and which questions remain open. Capital plans are more useful when the people reviewing replacement priorities can find that history alongside the assumptions in the plan.</p><p>Predictaf brings those records into a connected workflow. Its focus is physical assets and reserve intelligence, alongside the tools a property may use for resident communication, leasing, and accounting.</p></section>
        <section aria-labelledby="evidence-heading"><p className="reserve-kicker">How the connection works</p><h2 id="evidence-heading">Evidence → system outlook → facility plan → review</h2><div className="resource-grid solution-steps">{workflow.map(([title, body], index) => <article className="resource-card" key={title}><span className="solution-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
        <section className="solution-example"><p className="reserve-kicker">An illustrative example</p><h2>A repair report starts a review, not an automatic conclusion.</h2><p>Suppose a roof has repeated inspection findings and corrective work. The manager brings the dated findings, repair reports, and current reserve assumptions together. A qualified reviewer assesses whether the scope, cost, or timing assumptions need to change. The authorized team considers the facility-wide effect, approves the appropriate changes, and keeps an explanation with the updated plan.</p><p className="resource-byline">This is an example of a review process, not a customer outcome. Repeated repairs alone do not prove that an asset must be replaced or establish its remaining useful life.</p></section>
        <section id="human-review" aria-labelledby="review-heading"><p className="reserve-kicker">People remain responsible for decisions</p><h2 id="review-heading">Where human review is required</h2><p>Human review is required to validate evidence, assess technical assumptions, and authorize material planning and funding decisions. Your team defines its approval policy. Some workflows may apply updates where configured policy allows; that automation does not independently verify the input or replace the responsibilities below.</p><div className="resource-grid solution-steps">{reviews.map(([title, body]) => <article className="resource-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><p>AI-assisted recommendations are inputs to this review. Review the evidence and uncertainty before relying on an explanation or forecast. Predictaf does not guarantee equipment life, future project costs, funding adequacy, or a particular outcome.</p><p><a href="/privacy">Read the Privacy Policy and AI disclosures →</a></p></section>
        <section><h2>Explore the work behind the plan</h2><div className="resource-grid"><a className="resource-card" href="/hoa-maintenance"><h3>HOA maintenance</h3><p>Organize shared assets, recurring work, inspections, and follow-up.</p><span>See the community workflow →</span></a><a className="resource-card" href="/reserve-planning"><h3>Reserve planning</h3><p>Connect system evidence to facility-level capital planning discussions.</p><span>Explore reserve intelligence →</span></a></div><p><a href="/resources/building-asset-inventory">Build a useful asset inventory →</a></p><p><a href="/resources/inspection-work-orders">Turn inspection findings into work orders →</a></p><p><a href="/resources/capital-planning-guide">Prepare an HOA reserve-planning review →</a></p></section>
        <aside className="resource-cta"><h2>Bring your own planning questions.</h2><p>Explore the product, discuss your community, or ask about the right fit for your team.</p><div className="solution-actions"><a href="/explore-demo">Explore a demo →</a><a href="/pilot">Discuss the pilot →</a><a href="/#pricing">Request pricing →</a><a href="/register">Start a trial →</a></div></aside>
      </div>
    </main>
    <footer className="resource-header"><a href="/">Predictaf home</a><a href="/resources">Resources</a><a href="/support">Support</a><a href="/privacy">Privacy</a></footer>
  </div>;
}
