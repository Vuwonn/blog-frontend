/**
 * @file components/seo/seo.tsx
 * @description Meta tags for SEO optimization.
 */

import Head from 'next/head';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  article?: boolean;
}

export function SEO({ title, description, image, article }: SEOProps) {
  // Since we are in App Router, we use metadata object in page.tsx
  // But for more complex dynamic tags, we can create this helper.
  // In App Router, we usually export generateMetadata from pages.
  return null; 
}
