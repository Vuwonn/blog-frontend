import { Metadata } from 'next';

/**
 * @file lib/seo.ts
 * @description Centralized SEO configuration and metadata generation.
 */

export const siteConfig = {
  name: 'TechBato',
  description: 'A premium space for ideas. Deep dives into technology, design, and productivity.',
  url: 'https://techbato.vercel.app', // Should be updated to actual URL
  ogImage: 'https://picsum.photos/seed/techbato/1200/630',
  links: {
    twitter: 'https://twitter.com/techbato',
    github: 'https://github.com/techbato',
  },
  author: 'TechBato Editorial Team',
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
    : `${siteConfig.name} | Deep Dives into Tech`;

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
      creator: '@techbato',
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
