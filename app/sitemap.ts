import { MetadataRoute } from 'next';
import { posts } from '@/data/posts';
import { siteConfig } from '@/lib/seo';

/**
 * @file app/sitemap.ts
 * @description Generates sitemap.xml for better search engine indexing.
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/blog', '/about'].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const postRoutes = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...routes, ...postRoutes];
}
