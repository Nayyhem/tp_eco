import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/profile';

/** Required by Next.js when metadata routes are exported to static files. */
export const dynamic = 'force-static';

/** Static, deterministic sitemap generated at export time. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date('2026-11-30T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
