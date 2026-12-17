// Minimal gtag type declarations for GA4.
declare namespace Gtag {
  type Gtag = (...args: unknown[]) => void;
}

interface Window {
  gtag: Gtag.Gtag;
  dataLayer: unknown[];
}
