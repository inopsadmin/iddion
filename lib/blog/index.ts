import { posts } from './posts';

/**
 * DEV-05 switches. Leave both false until the product-page redirects have been stable in Google
 * for 4 to 6 weeks. Flip the matching switch in inops.tech (app/lib/blogMigration.ts) at the same time.
 */
export const BLOG_LIVE = false;
/** The pillar post brings the most product-related visits, so it moves last. */
export const PILLAR_LIVE = false;
const PILLAR = 'what-is-contract-labour-management-system';

export const livePosts = posts.filter((p) => BLOG_LIVE && (PILLAR_LIVE || p.slug !== PILLAR));
export const getLivePost = (slug: string) => livePosts.find((p) => p.slug === slug);

/** Post links are written as inops.tech paths. Point each one at wherever that page lives now. */
export function resolveHref(href: string): string {
  const own = href.replace(/^https:\/\/(www\.)?iddion\.com/, '');
  if (own !== href) return own || '/';
  if (!href.startsWith('/') || href === '/contact') return href;
  if (href.startsWith('/blog/') && getLivePost(href.slice(6))) return href;
  return `https://inops.tech${href}`;
}

export const resolveHtml = (html: string) => html.replace(/href="([^"]+)"/g, (_, h) => `href="${resolveHref(h)}"`);
