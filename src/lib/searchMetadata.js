import { SITE, resources } from '../data/resources.js';
import { solutions } from '../data/solutions.js';
import { inventoryTemplate } from '../data/assetInventory.js';
import { maintenanceTemplate } from '../data/maintenanceChecklist.js';
import { inspectionWalkthrough } from '../data/inspectionWalkthroughMetadata.js';
import { guideDetails, guideSources, GUIDE_UPDATED_ON } from '../data/guideDetails.js';

export const publicPages = {
  [inventoryTemplate.path]: { title: inventoryTemplate.title, description: inventoryTemplate.description },
  [maintenanceTemplate.path]: { title: maintenanceTemplate.title, description: maintenanceTemplate.description },
  [inspectionWalkthrough.path]: { title: inspectionWalkthrough.title, description: inspectionWalkthrough.description },
  ...Object.fromEntries(Object.entries(solutions).map(([path, page]) => [path, { title: page.title, description: page.description }])),
  '/': { title: 'Predictaf | Preventive Maintenance & Reserve Intelligence', description: 'Predictaf connects CMMS operations with system-level and facility-level Reserve Studies, helping property teams turn maintenance evidence into clearer capital plans.' },
  '/about': { title: 'About Predictaf | Maintenance Evidence & Reserve Planning', description: 'Learn how Predictaf connects asset maintenance, inspections, and service history to reserve planning, and where people review evidence and approve decisions.' },
  '/pilot': { title: 'Founding Community Pilot | Predictaf', description: 'Five HOA communities. A 90-day working partnership to bring assets, maintenance, documents, work requests, and reserve priorities into view with Predictaf.' },
  '/explore-demo': { title: 'Explore the Maintenance & Reserve Planning Demo | Predictaf', description: 'Explore Predictaf with a populated facility portfolio. See building assets, maintenance, inspections, and reserve planning in a guided demo workflow.' },
  '/resources': { title: 'Property Maintenance Resources | Predictaf', description: 'Practical guides to building assets, preventive maintenance, inspections, CMMS selection, and capital planning.' },
  '/support': { title: 'Product Support | Predictaf', description: 'Find answers to common questions about using Predictaf for property maintenance, assets, and facility operations.' },
  '/quickstart': { title: 'Quick Start Guide | Predictaf', description: 'Get started with Predictaf: register your community, download the mobile app, and begin organizing property operations.' },
  '/privacy': { title: 'Privacy Policy & AI Disclosures | Predictaf', description: 'Read how Predictaf collects, uses, and protects information, including disclosures about optional AI processing.' },
  '/careers': { title: 'Careers | Predictaf', description: 'Learn about career opportunities at Predictaf and how to contact the team.' },
};

export function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function getSearchMetadata(pathname) {
  const path = normalizePath(pathname);
  const downloadTemplate = [inventoryTemplate, maintenanceTemplate].find(item => item.path === path);
  const article = resources.find(item => path === '/resources/' + item.slug);
  const utility = {
    '/login': { title: 'Log In | Predictaf', description: 'Log in to your Predictaf account.' },
    '/register': { title: 'Start a Free Trial | Predictaf', description: 'Register your organization to get started with Predictaf.' },
    '/pages/logos': { title: 'Brand Assets | Predictaf', description: 'Predictaf brand assets.' },
  }[path] || (path.startsWith('/pricing/quote/') ? { title: 'Pricing Quote | Predictaf', description: 'Review your Predictaf pricing quote.' } : path.startsWith('/news-letter') ? { title: 'Newsletter | Predictaf', description: 'Read the Predictaf newsletter.' } : path === '/social' || path.startsWith('/social/') || path === '/linkedin' ? { title: 'Connect with Predictaf', description: 'Visit Predictaf on social media.' } : null);
  const page = article ? { title: (guideDetails[article.slug]?.searchTitle || article.title) + ' | Predictaf', description: article.metaDescription || article.answer } : publicPages[path] || utility;
  const noindex = !publicPages[path] && !article;
  const url = SITE + path;
  const title = page?.title || 'Page Not Found | Predictaf';
  const description = page?.description || 'Explore Predictaf property maintenance and reserve planning resources.';
  const schema = {
    '@context': 'https://schema.org',
    '@type': article ? 'Article' : path === '/resources' ? 'CollectionPage' : path === '/about' ? 'AboutPage' : 'WebPage',
    '@id': url + '#page', url, name: title, description,
    isPartOf: { '@id': SITE + '/#website' },
    ...(downloadTemplate ? { mainEntity: {
      '@type': 'DigitalDocument', name: downloadTemplate.title.replace(' | Predictaf', ''),
      description: downloadTemplate.description,
      encoding: { '@type': 'MediaObject', contentUrl: SITE + downloadTemplate.download, encodingFormat: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
      publisher: { '@id': SITE + '/#organization' },
    } } : {}),
    ...(path === '/about' ? { about: { '@id': SITE + '/#organization' } } : {}),
    ...(article ? {
      headline: article.title, mainEntityOfPage: url,
      author: { '@id': SITE + '/#organization' }, publisher: { '@id': SITE + '/#organization' },
      ...(guideDetails[article.slug] ? {
        dateModified: GUIDE_UPDATED_ON,
        citation: guideDetails[article.slug].sources.map(key => guideSources[key].url),
      } : {}),
    } : {}),
  };
  const breadcrumbs = path === '/' || noindex ? null : {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Home', item: SITE + '/' },
      ...(article || downloadTemplate || path === inspectionWalkthrough.path ? [{ name: 'Resources', item: SITE + '/resources' }] : []),
      { name: path === '/about' ? 'About' : path === inventoryTemplate.path ? 'Asset inventory template' : path === maintenanceTemplate.path ? 'Preventive maintenance checklist' : path === inspectionWalkthrough.path ? 'Inspection to work order' : solutions[path]?.breadcrumbLabel || article?.title || title.replace(' | Predictaf', ''), item: url },
    ].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
  };
  return { path, url, title, description, noindex, schema, breadcrumbs, ogType: article ? 'article' : 'website' };
}

export const indexablePaths = [...Object.keys(publicPages), ...resources.map(item => '/resources/' + item.slug)];
