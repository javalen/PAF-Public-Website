import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../data/resources.js';
import { getSearchMetadata } from '../lib/searchMetadata.js';

export default function SearchMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = getSearchMetadata(pathname);
    document.title = page.title;
    function meta(attribute, name, content) {
      const elements = [...document.head.querySelectorAll(`meta[${attribute}="${name}"]`)];
      const element = elements.shift() || document.createElement('meta');
      elements.forEach(duplicate => duplicate.remove());
      element.setAttribute(attribute, name);
      element.content = content;
      document.head.appendChild(element);
    }
    meta('name', 'description', page.description);
    meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    // Convert the legacy Twitter property attributes to standard name attributes.
    document.head.querySelectorAll('meta[property^="twitter:"]').forEach(item => item.remove());
    for (const prefix of ['og', 'twitter']) {
      const attribute = prefix === 'og' ? 'property' : 'name';
      meta(attribute, prefix + ':title', page.title);
      meta(attribute, prefix + ':description', page.description);
      meta(attribute, prefix + ':url', page.url);
    }
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:image', SITE + '/reserve-operations-story.jpg');
    meta('property', 'og:type', page.ogType);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = page.url;
    for (const id of ['page-schema', 'breadcrumb-schema']) document.getElementById(id)?.remove();
    for (const [id, data] of [['page-schema', page.noindex ? null : page.schema], ['breadcrumb-schema', page.breadcrumbs]]) {
      if (!data) continue;
      const script = document.createElement('script');
      script.id = id; script.type = 'application/ld+json'; script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    }
  }, [pathname]);
  return null;
}
