import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';

/**
 * @file app/robots.ts
 * @description Generates robots.txt for search engine crawlers.
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/manage/', '/api/'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
