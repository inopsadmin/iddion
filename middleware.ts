import { NextRequest, NextResponse } from 'next/server';

// Task 6: WordPress legacy URL handling
// wp-sitemap.xml patterns → 410 Gone
const WP_SITEMAP_PATTERN = /^\/(wp-sitemap(?:-[^/]+)?\.xml)$/;

// Known WP post/page slugs from export [PENDING: add remaining slugs from WP export]
// TODO: replace this list with the full WP export URL list
const WP_KNOWN_SLUGS: string[] = [
  // Add additional WordPress post/page paths here as they come from the WP export
  // e.g. '/some-old-post-title', '/another-old-page',
];

// Paths that are real current pages — do NOT redirect these
const CURRENT_PATHS = new Set([
  '/', '/clms', '/hris', '/ewa', '/contact',
  '/resources/clra-checklist', '/resources/labour-codes', '/resources/ewa-attrition',
  '/sitemap.xml', '/robots.txt',
  `/${process.env.INDEXNOW_KEY ?? '72c128eb406d4323a183f8df88a7dedc'}.txt`,
]);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 410 for WordPress sitemap files
  if (WP_SITEMAP_PATTERN.test(pathname)) {
    return new NextResponse(null, { status: 410 });
  }

  // Catch-all: redirect unknown WP paths to home
  if (WP_KNOWN_SLUGS.includes(pathname) || WP_KNOWN_SLUGS.includes(pathname.replace(/\/$/, ''))) {
    return NextResponse.redirect('https://www.iddion.com/', 301);
  }

  return NextResponse.next();
}

export const config = {
  // Run only on paths that look like old WP patterns; keep API and static out
  matcher: [
    '/wp-sitemap.xml',
    '/wp-sitemap:path*.xml',
    // Add specific WP slug paths once the export list is available [PENDING]
  ],
};
