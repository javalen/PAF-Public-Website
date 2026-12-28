import { getSearchMetadata } from './searchMetadata.js';

const ATTRIBUTION_KEY = 'predictaf_acquisition';
const aiSources = { 'chatgpt.com': 'ChatGPT', 'chat.openai.com': 'ChatGPT', 'perplexity.ai': 'Perplexity', 'copilot.microsoft.com': 'Copilot', 'gemini.google.com': 'Gemini', 'claude.ai': 'Claude' };
const aiAliases = { chatgpt: 'ChatGPT', openai: 'ChatGPT', perplexity: 'Perplexity', copilot: 'Copilot', gemini: 'Gemini', claude: 'Claude' };
const sourceLabel = source => {
  const ai = Object.keys(aiSources).find(domain => source === domain || source.endsWith('.' + domain));
  if (ai || aiAliases[source]) return ai ? aiSources[ai] : aiAliases[source];
  if (source === 'google' || /(^|\.)google\.[a-z.]+$/.test(source)) return 'Google';
  if (source === 'bing' || /(^|\.)bing\.com$/.test(source)) return 'Bing';
  return source ? 'Other referral' : 'Direct or unknown';
};
const safePath = path => {
  const page = getSearchMetadata(path);
  return page.noindex ? (['/register', '/login'].includes(page.path) ? page.path : '/other') : page.path;
};

export function getAcquisition() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_KEY));
    if (saved && typeof saved.landing_path === 'string' && typeof saved.referral_source === 'string' && typeof saved.acquisition_channel === 'string' && typeof saved.ai_source === 'string') return saved;
  } catch { /* Storage may be unavailable. Attribution must not interrupt forms. */ }
  let hostname = '';
  try { hostname = new URL(document.referrer).hostname.toLowerCase(); } catch { /* Direct visit. */ }
  const params = new URLSearchParams(window.location.search || '');
  const campaignSource = (params.get('utm_source') || '').trim().toLowerCase();
  const medium = (params.get('utm_medium') || '').trim().toLowerCase();
  const source = sourceLabel(campaignSource || hostname);
  const paid = ['gclid', 'dclid', 'gbraid', 'wbraid', 'msclkid'].some(key => params.has(key)) || /^(cpc|ppc|paid.*|display|cpm|cpv)$/.test(medium);
  const ai = Object.values(aiSources).includes(source);
  // Explicit campaign media take precedence over the referrer. Only fixed labels
  // enter analytics; never copy arbitrary campaign text, query strings or IDs.
  const channel = paid ? 'Paid' : medium && !['organic', 'referral'].includes(medium) ? 'Other campaign' : ai ? 'AI referral' : ['Google', 'Bing'].includes(source) ? 'Organic search' : source === 'Direct or unknown' ? 'Direct or unknown' : 'Referral';
  const acquisition = {
    landing_path: safePath(window.location.pathname), referral_source: source,
    acquisition_channel: channel, ai_source: ai ? source : 'None',
  };
  try { window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(acquisition)); } catch { /* Optional storage. */ }
  return acquisition;
}

export function trackAiReferral() {
  const acquisition = getAcquisition();
  if (acquisition.acquisition_channel !== 'AI referral') return;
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
