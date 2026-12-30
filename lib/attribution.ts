/**
 * Task 3: First-touch attribution capture.
 * Reads UTM params + referrer + landing page from the first pageview of a session.
 * Values are stored in sessionStorage so internal navigation does NOT overwrite them.
 */

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landing_page: string;
};

const KEY = 'iddion_attribution';
export const GROUP_DOMAINS = ['inops.tech', 'iddion.com', 'sambal.work'];

export function captureAttribution(): Attribution {
  if (typeof window === 'undefined') return emptyAttribution();

  // Return stored value if already captured this session
  const stored = sessionStorage.getItem(KEY);
  const params = new URLSearchParams(window.location.search);
  // A new campaign-tagged landing replaces the stored values.
  if (stored && !params.get('utm_source')) {
    try { return JSON.parse(stored) as Attribution; } catch { /* fall through */ }
  }

  const attribution: Attribution = {
    utm_source:   params.get('utm_source')   ?? '',
    utm_medium:   params.get('utm_medium')   ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    utm_content:  params.get('utm_content')  ?? '',
    utm_term:     params.get('utm_term')     ?? '',
    referrer:     document.referrer ?? '',
    landing_page: window.location.href,
  };

  sessionStorage.setItem(KEY, JSON.stringify(attribution));
  return attribution;
}

/** The hidden fields every form submits along with what the visitor typed. */
export function getLeadContext() {
  return { ...getAttribution(), page: typeof window === 'undefined' ? '' : window.location.pathname };
}

/** Carries the campaign tags across to the other group sites, which keep their own storage. */
export function withCampaign(href: string): string {
  const url = new URL(href, window.location.href);
  const sibling = GROUP_DOMAINS.some((d) => url.hostname === d || url.hostname === `www.${d}`);
  if (!sibling || url.hostname === window.location.hostname || url.searchParams.has('utm_source')) return href;
  const attribution = captureAttribution();
  if (!attribution.utm_source) return href;
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const) {
    if (attribution[key]) url.searchParams.set(key, attribution[key]);
  }
  return url.toString();
}

export function getAttribution(): Attribution {
  if (typeof window === 'undefined') return emptyAttribution();
  const stored = sessionStorage.getItem(KEY);
  if (stored) {
    try { return JSON.parse(stored) as Attribution; } catch { /* fall through */ }
  }
  return emptyAttribution();
}

function emptyAttribution(): Attribution {
  return { utm_source: '', utm_medium: '', utm_campaign: '', utm_content: '', utm_term: '', referrer: '', landing_page: '' };
}
