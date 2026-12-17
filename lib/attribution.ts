/**
 * Task 3: First-touch attribution capture.
 * Reads UTM params + referrer + landing page from the first pageview of a session.
 * Values are stored in sessionStorage so internal navigation does NOT overwrite them.
 */

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
  landing_page: string;
};

const KEY = 'iddion_attribution';

export function captureAttribution(): Attribution {
  if (typeof window === 'undefined') return emptyAttribution();

  // Return stored value if already captured this session
  const stored = sessionStorage.getItem(KEY);
  if (stored) {
    try { return JSON.parse(stored) as Attribution; } catch { /* fall through */ }
  }

  const params = new URLSearchParams(window.location.search);
  const attribution: Attribution = {
    utm_source:   params.get('utm_source')   ?? '',
    utm_medium:   params.get('utm_medium')   ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    referrer:     document.referrer ?? '',
    landing_page: window.location.href,
  };

  sessionStorage.setItem(KEY, JSON.stringify(attribution));
  return attribution;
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
  return { utm_source: '', utm_medium: '', utm_campaign: '', referrer: '', landing_page: '' };
}
