import type { MetadataRoute } from 'next';
import { execSync } from 'child_process';
import { SITE_URL } from '@/lib/site';
import { modules } from '@/lib/module';
import { livePosts } from '@/lib/blog';

/** Returns the last git-commit date for the given file (or today as fallback). */
function gitLastmod(filePath: string): Date {
  try {
    const iso = execSync(`git log -1 --format=%cI -- "${filePath}"`, { cwd: process.cwd(), stdio: ['pipe', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (iso) return new Date(iso);
  } catch { /* fall through */ }
  return new Date();
}

/** All indexable routes: [url-path, source-file-relative-to-repo-root] */
const ROUTES: { path: string; file: string; priority: number }[] = [
  { path: '',                         file: 'app/page.tsx',                              priority: 1.0 },
  { path: '/clms',                    file: 'app/clms/page.tsx',                         priority: 0.9 },
  { path: '/worker-app',              file: 'app/worker-app/page.tsx',                   priority: 0.7 },
  { path: '/risk-check',              file: 'app/risk-check/page.tsx',                   priority: 0.7 },
  { path: '/pricing',                 file: 'app/pricing/page.tsx',                      priority: 0.7 },
  { path: '/resources/glossary',           file: 'app/resources/glossary/page.tsx',           priority: 0.6 },
  { path: '/resources/research-insights',  file: 'app/resources/research-insights/page.tsx',  priority: 0.6 },
  { path: '/hris',                    file: 'app/hris/page.tsx',                         priority: 0.9 },
  { path: '/contact',                 file: 'app/contact/page.tsx',                      priority: 0.8 },
  { path: '/industries/electronics',  file: 'app/industries/electronics/page.tsx',       priority: 0.7 },
  { path: '/industries/pharma',       file: 'app/industries/pharma/page.tsx',            priority: 0.7 },
  { path: '/industries/manufacturing-automotive', file: 'app/industries/manufacturing-automotive/page.tsx', priority: 0.7 },
  { path: '/industries/steel-cement-mining', file: 'app/industries/steel-cement-mining/page.tsx', priority: 0.7 },
  { path: '/industries/ports-logistics-warehousing', file: 'app/industries/ports-logistics-warehousing/page.tsx', priority: 0.7 },
  { path: '/industries/infrastructure-energy-epc', file: 'app/industries/infrastructure-energy-epc/page.tsx', priority: 0.7 },
  { path: '/industries/retail-facility-management', file: 'app/industries/retail-facility-management/page.tsx', priority: 0.7 },
  { path: '/industries/defence-psu', file: 'app/industries/defence-psu/page.tsx', priority: 0.7 },
  { path: '/industries/healthcare', file: 'app/industries/healthcare/page.tsx', priority: 0.7 },
  { path: '/integrations',            file: 'app/integrations/page.tsx',                 priority: 0.5 },
  { path: '/resources/clra-checklist',file: 'app/resources/clra-checklist/page.tsx',     priority: 0.7 },
  { path: '/resources/labour-codes',  file: 'app/resources/labour-codes/page.tsx',       priority: 0.7 },
  { path: '/resources/ewa-attrition', file: 'app/resources/ewa-attrition/page.tsx',      priority: 0.7 },
];

const MODULE_DATA_FILE = 'lib/module.ts';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ROUTES.map(({ path, file, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: gitLastmod(file),
    changeFrequency: 'monthly' as const,
    priority,
  }));

  const moduleRoutes = modules.map((mod) => ({
    url: `${SITE_URL}/clms/iddion-regx-modules/${mod.slug}`,
    lastModified: gitLastmod(MODULE_DATA_FILE),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogRoutes = livePosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModifiedIso ?? post.dateIso),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...moduleRoutes, ...blogRoutes];
}
