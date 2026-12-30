import { posts } from './posts';

/**
 * DEV-05 switches. Each post that is live here needs its 301 on inops.tech (app/lib/blogMigration.ts),
 * switched on in the same release, or Google sees two copies.
 */
export const BLOG_LIVE = true;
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
