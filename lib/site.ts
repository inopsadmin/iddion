/** Site-wide settings. Edit these before going live. */

/** Colour theme: 'vivid' | 'purple-pop' | 'ocean' | 'sunrise' | 'forest' (see app/themes.css). */
export const THEME = 'vivid';

/** Production domain, no trailing slash. Used for canonical URLs, sitemap, Open Graph and schema. */
export const SITE_URL = 'https://www.iddion.com';

export const SITE_NAME = 'IDDION';

export const ORG = {
  name: 'IDDION',
  legalName: 'Iddion Solutions Pvt. Ltd.',
  parentUrl: 'https://inops.tech',
  foundingDate: '2014',
  email: 'support@inops.tech',
  address: {
    streetAddress: '921, Laxmi Tower, 5th Main Rd, Sector 7, HSR Layout',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560102',
    addressCountry: 'IN',
  },
  /** Official profiles (LinkedIn, YouTube, etc.). Strongly helps search and AI engines identify the brand. */
  sameAs: [
    'https://inops.tech',
    'https://www.sambal.work',
    // TODO (Task 31 PENDING): add LinkedIn company page URL(s) here
    // e.g. 'https://www.linkedin.com/company/<iddion-page-id>',
  ] as string[],
};

/**
 * Group metrics shown on iddion.com and inops.tech. Keep both sites on these values.
 * TODO (DEV-56): confirm the verified count with ops, then update here only.
 * iddion.com currently says "70+ sites live"; inops.tech says "75+ Major Plants".
 */
export const GROUP_STATS = {
  sitesLive: '70+',
} as const;

export const PRODUCTS = [
  { href: '/clms', label: 'Contract Labour (RegX)', blurb: 'Gate to payroll, CLRA compliance included' },
  { href: '/hris', label: 'HRIS & Payroll', blurb: 'Payroll fed by the same attendance' },
];

// TODO (Task 31 PENDING): replace with real Twitter/X handle once confirmed
export const TWITTER_HANDLE = '@iddion';

export const KEYWORDS_BRAND = [
  'InOps',
  'InOps Solutions',
  'IDDION',
  'iddion.com',
] as const;

export const KEYWORDS_BASE = [
  ...KEYWORDS_BRAND,
  'contract labour management',
  'CLRA compliance',
  'HRIS',
  'payroll software',
  'earned wage access',
  'workforce management',
  'India',
] as const;

export function getSiteUrl(): string {
  return SITE_URL;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function defaultOgImageUrl(): string {
  return `${SITE_URL}/og-image.png`;
}
