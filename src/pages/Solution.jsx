import { useLocation } from 'react-router-dom';
import { solutions } from '../data/solutions.js';
import { resources } from '../data/resources.js';
import './Home.css';
import './Resources.css';
import './Solution.css';

export default function Solution() {
  const { pathname } = useLocation();
  const page = solutions[pathname.replace(/\/+$/, '')];
  if (!page) return null;
  return <div className="reserve-site solution-site">
    <header className="resource-header"><a href="/" aria-label="Predictaf home">Predictaf</a><nav aria-label="Main navigation">{Object.entries(solutions).map(([path, item]) => <a key={path} href={path} aria-current={page === item ? 'page' : undefined}>{item.breadcrumbLabel}</a>)}<a href="/resources">Resources</a></nav></header>
    <main>
      <section className="solution-hero"><div className="resource-content">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / {page.breadcrumbLabel}</nav>
        <p className="reserve-kicker">{page.eyebrow}</p><h1>{page.heading}</h1><p className="resource-answer">{page.intro}</p>
        <div className="solution-actions"><a className="solution-primary" href={page.primary[1]}>{page.primary[0]} →</a><a href="/#pricing">Request pricing →</a></div>
      </div></section>
      <div className="resource-content">
        <section aria-labelledby="workflow-heading"><p className="reserve-kicker">A practical workflow</p><h2 id="workflow-heading">{page.workflowHeading || 'From asset records to informed decisions'}</h2><div className="resource-grid solution-steps">{page.steps.map(([title, body], index) => <article className="resource-card" key={title}><span className="solution-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
        <section className="solution-example"><p className="reserve-kicker">In practice</p><h2>{page.exampleTitle}</h2><p>{page.example}</p><p className="resource-byline">{page.exampleNote}</p></section>
        <section className="aeo-faq"><h2>Questions your team may be asking</h2>{page.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
        <section><h2>Build the foundation with these guides</h2><p><a href="/asset-inventory-template">Download the free building asset inventory template →</a></p><div className="resource-grid">{page.guides.map(slug => resources.find(item => item.slug === slug)).map(guide => <a className="resource-card" key={guide.slug} href={'/resources/' + guide.slug}><h3>{guide.title}</h3><p>{guide.answer}</p><span>Read the guide →</span></a>)}</div><p><a href={page.related}>{page.relatedLabel} →</a></p></section>
        <aside className="resource-cta"><h2>Choose your next step</h2><p>{page.showPilot === false ? 'Explore the product, discuss pricing, or start organizing your building assets.' : 'See the product, discuss your community, or start organizing your assets.'}</p><div className="solution-actions"><a href="/explore-demo">Explore a demo →</a>{page.showPilot !== false && <a href="/pilot">Discuss the pilot →</a>}<a href="/#pricing">Request pricing →</a><a href="/register">Start a trial →</a></div></aside>
        <p><a href="/multifamily-preventive-maintenance-checklist">Get the free multifamily preventive maintenance checklist →</a></p>
        <p><a href="/inspection-to-work-order">See the inspection-to-work-order handoff →</a></p>
      </div>
    </main>
    <footer className="resource-header"><a href="/">Predictaf home</a><a href="/about">About Predictaf</a><a href="/support">Support</a><a href="/privacy">Privacy</a></footer>
  </div>;
}
