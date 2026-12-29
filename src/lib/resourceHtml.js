import { resources } from '../data/resources.js';
import { solutions } from '../data/solutions.js';
import { inventoryTemplate } from '../data/assetInventory.js';
import { maintenanceTemplate } from '../data/maintenanceChecklist.js';
import { inspectionWalkthrough } from '../data/inspectionWalkthroughMetadata.js';
import { guideDetails, guideSources, GUIDE_UPDATED_ON } from '../data/guideDetails.js';
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function practicalHtml(details) {
  if (!details) return '';
  const e = escapeHtml;
  return `<section class="resource-example" id="practical-example"><p class="reserve-kicker">Practical example</p><h2>${e(details.exampleTitle)}</h2><p>${e(details.example)}</p><p class="resource-byline">Illustrative scenario, not a customer case study or a promised result.</p></section>
<section class="resource-checklist" id="checklist"><h2>${e(details.checklistTitle)}</h2><p>Use this as a planning aid. Adapt it to your property, equipment instructions, responsibilities, and qualified advice.</p><ol>${details.checklist.map(item => `<li>${e(item)}</li>`).join('')}</ol></section>
<section class="resource-sources" id="sources"><h2>Sources and further reading</h2><ul>${details.sources.map(key => {
    const source = guideSources[key];
    return `<li><a href="${e(source.url)}">${e(source.title)}</a><p>${e(source.context)}</p></li>`;
  }).join('')}</ul><p class="resource-byline">These references support the general educational guidance. They do not endorse Predictaf or verify its features.</p></section>`;
}

export function resourceHtml(article) {
  const e = escapeHtml;
  const details = article && guideDetails[article.slug];
  const list = resources.filter(item => item.slug !== article?.slug);
  return '<div class="resource-content"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources">Resources</a></nav>' + (article
    ? '<article><p class="reserve-kicker">Maintenance &amp; capital planning guide</p><h1>'+e(article.title)+'</h1><p class="resource-answer">'+e(article.answer)+'</p><p class="resource-byline">By Predictaf · Product education'+(details ? ` · Updated <time datetime="${GUIDE_UPDATED_ON}">December 28, 2026</time>` : '')+'</p>'+(details ? '<nav class="resource-jump-links" aria-label="On this page"><a href="#practical-example">Practical example</a><a href="#checklist">Checklist</a><a href="#sources">Sources</a></nav>' : '')+article.sections.map(([heading,body])=>'<section><h2>'+e(heading)+'</h2><p>'+e(body)+'</p></section>').join('')+practicalHtml(details)+'</article>'
    : '<h1>Property maintenance resources</h1><p class="resource-answer">Practical answers for property teams managing building assets, preventive maintenance, inspections, and long-term capital plans. Each guide includes an illustrative example, a practical checklist, and sources for further reading.</p>')
    + (!article || inventoryTemplate.guides.includes(article.slug) ? '<section class="resource-example"><p class="reserve-kicker">Free Excel template</p><h2>Start your building asset inventory</h2><p>Get a blank inventory, fictional examples, field definitions, and setup instructions. No email or account required.</p><a href="'+inventoryTemplate.path+'">Get the building asset inventory template →</a></section>' : '')
    + (!article || maintenanceTemplate.guides.includes(article.slug) ? '<section class="resource-example"><p class="reserve-kicker">Free Excel checklist</p><h2>Plan multifamily preventive maintenance</h2><p>Connect tasks to assets, responsible owners, schedule sources, completion evidence, and follow-up.</p><a href="'+maintenanceTemplate.path+'">Get the multifamily preventive maintenance checklist →</a></section>' : '')
    + (!article || inspectionWalkthrough.guides.includes(article.slug) ? '<section class="resource-example"><p class="reserve-kicker">Practical walkthrough</p><h2>Carry an inspection finding through to reviewed work</h2><p>Follow the handoff from observation to assignment, completion evidence, validation, and asset history.</p><a href="'+inspectionWalkthrough.path+'">Follow the inspection-to-work-order walkthrough →</a></section>' : '')
    + '<aside class="resource-cta"><h2>See the workflow in Predictaf</h2><p>'+e(details?.nextStep || 'Explore connected asset maintenance and reserve planning.')+'</p><ul>'+Object.entries(solutions).map(([path,page])=>'<li><a href="'+path+'">'+e(page.title.replace(' | Predictaf',''))+' →</a></li>').join('')+'</ul><div class="resource-conversion-links"><a href="/explore-demo">Explore a demo →</a><a href="/pilot">Discuss the pilot →</a><a href="/#pricing">Request pricing →</a><a href="/register">Start a trial →</a></div></aside><section><h2>'+(article?'Related resources':'Explore the guides')+'</h2><div class="resource-grid">'+list.map(item=>'<a class="resource-card" href="/resources/'+item.slug+'"><h3>'+e(item.title)+'</h3><p>'+e(item.answer)+'</p><span>Read the guide →</span></a>').join('')+'</div></section></div>';
}
