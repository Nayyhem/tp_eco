import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/profile';

/** Required by Next.js when metadata routes are exported to static files. */
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
