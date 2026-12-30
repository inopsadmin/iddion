// DEV-21: paste the article's sambal.work address once it is published there, and remove
// /resources/ewa-attrition from app/sitemap.ts and its card on the homepage. Empty = no redirect.
const EWA_ARTICLE_URL = '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      // ── Task 4: canonicalise to https://www.iddion.com in one hop ──────────
      // Non-www HTTP → www HTTPS
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'iddion.com' }],
        destination: 'https://www.iddion.com/:path*',
        permanent: true,
      },

      // ── DEV-22: Salary++ is sold on sambal.work only ───────────────────────
      {
        source: '/ewa',
        destination: 'https://www.sambal.work/salary-plus-plus',
        permanent: true,
      },

      ...(EWA_ARTICLE_URL
        ? [{ source: '/resources/ewa-attrition', destination: EWA_ARTICLE_URL, permanent: true }]
        : []),

      // ── Task 6: Old WordPress URLs ─────────────────────────────────────────
      {
        source: '/the-future-of-work-how-biometric-attendance-systems-are-shaping-the-workplace',
        destination: 'https://www.iddion.com/clms',
        permanent: true,
      },
      {
        source: '/the-future-of-work-how-biometric-attendance-systems-are-shaping-the-workplace/',
        destination: 'https://www.iddion.com/clms',
        permanent: true,
      },
      {
        source: '/top-8-access-control-technology-trends-for-2024',
        destination: 'https://inops.tech/turnstiles-access',
        permanent: true,
      },
      {
        source: '/top-8-access-control-technology-trends-for-2024/',
        destination: 'https://inops.tech/turnstiles-access',
        permanent: true,
      },
      {
        source: '/author/admin',
        destination: 'https://www.iddion.com/',
        permanent: true,
      },
      {
        source: '/author/admin/',
        destination: 'https://www.iddion.com/',
        permanent: true,
      },
      {
        source: '/category/uncategorized',
        destination: 'https://www.iddion.com/',
        permanent: true,
      },
      {
        source: '/category/uncategorized/',
        destination: 'https://www.iddion.com/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
