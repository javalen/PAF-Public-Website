import { getSearchMetadata } from './searchMetadata.js';

const ATTRIBUTION_KEY = 'predictaf_acquisition';
const aiSources = { 'chatgpt.com': 'ChatGPT', 'chat.openai.com': 'ChatGPT', 'perplexity.ai': 'Perplexity', 'copilot.microsoft.com': 'Copilot', 'gemini.google.com': 'Gemini', 'claude.ai': 'Claude' };
const safePath = path => {
  const page = getSearchMetadata(path);
  return page.noindex ? (['/register', '/login'].includes(page.path) ? page.path : '/other') : page.path;
};

export function getAcquisition() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_KEY));
    if (saved && typeof saved.landing_path === 'string' && typeof saved.referral_source === 'string') return saved;
  } catch { /* Storage may be unavailable. Attribution must not interrupt forms. */ }
  let hostname = '';
  try { hostname = new URL(document.referrer).hostname.toLowerCase(); } catch { /* Direct visit. */ }
  const match = Object.keys(aiSources).find(domain => hostname === domain || hostname.endsWith('.' + domain));
  const source = match ? aiSources[match] : /(^|\.)google\.[a-z.]+$/.test(hostname) ? 'Google' : /(^|\.)bing\.com$/.test(hostname) ? 'Bing' : hostname ? 'Other referral' : 'Direct or unknown';
  const acquisition = { landing_path: safePath(window.location.pathname), referral_source: source };
  try { window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(acquisition)); } catch { /* Optional storage. */ }
  return acquisition;
}

export function trackAiReferral() {
  const acquisition = getAcquisition();
  if (!Object.values(aiSources).includes(acquisition.referral_source)) return;
  try {
    window.gtag?.('event', 'ai_referral', { ai_source: acquisition.referral_source, landing_path: acquisition.landing_path });
    window.clarity?.('set', 'ai_source', acquisition.referral_source);
  } catch { /* Analytics must not interrupt the application. */ }
}

// Call only after the server confirms success. Never pass contact details or IDs.
export function trackConfirmedConversion(type) {
  if (!['demo_request', 'pilot_interest', 'pricing_request', 'trial_registration'].includes(type)) return;
  try {
    window.gtag?.('event', type === 'trial_registration' ? 'sign_up' : 'generate_lead', {
      ...getAcquisition(), lead_type: type, conversion_path: safePath(window.location.pathname),
    });
  } catch { /* A blocked analytics provider must not make a successful form fail. */ }
}
