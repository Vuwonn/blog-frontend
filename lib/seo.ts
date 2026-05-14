import { Metadata } from 'next';

/**
 * @file lib/seo.ts
 * @description Centralized SEO configuration and metadata generation.
 */

export const siteConfig = {
  name: 'Lumina Blog',
  description: 'A premium space for ideas that illuminate. Deep dives into technology, design, and productivity.',
  url: 'https://lumina-blog.vercel.app', // Should be updated to actual URL
  ogImage: 'https://picsum.photos/seed/lumina/1200/630',
  links: {
    twitter: 'https://twitter.com/lumina',
    github: 'https://github.com/lumina',
  },
  author: 'Lumina Editorial Team',
};

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  url = siteConfig.url,
  type = 'website',
  publishedTime,
  authors = [siteConfig.author],
}: SEOProps = {}): Metadata {
  const fullTitle = title 
    ? `${title} | ${siteConfig.name}` 
    : `${siteConfig.name} | Illuminate Your Thoughts`;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title || siteConfig.name,
        },
      ],
      type,
      ...(publishedTime && { publishedTime }),
      ...(authors && { authors }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      creator: '@lumina',
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
  };
}
