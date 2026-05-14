/**
 * @file types/blog.ts
 * @description Type definitions for the blog system. 
 * Shared across the application for type safety.
 */

export type Category = string; // 'Technology' | 'Design' | 'Tutorial' | 'Productivity' | 'Lifestyle'

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface PostSection {
  title: string;
  content: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  sections?: PostSection[];
  coverImage: string;
  category: Category;
  author: Author;
  publishedAt: string;
  readingTime: string;
  tags: string[];
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
  };
}
