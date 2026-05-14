/**
 * @file components/blog/blog-card.tsx
 * @description A card component to display a summary of a blog post.
 */

import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { Clock, ArrowUpRight } from 'lucide-react';
import { BlogPost } from '@/types/blog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card className={featured 
        ? "flex flex-col md:flex-row overflow-hidden border-none bg-transparent shadow-none gap-6 md:gap-12" 
        : "h-full flex flex-col overflow-hidden border-none bg-transparent shadow-none transition-transform duration-300 group-hover:-translate-y-1"
      }>
        <div className={featured ? "flex-1 relative aspect-video md:aspect-[16/9] w-full" : "relative aspect-[3/2] w-full"}>
          <div className="absolute inset-0 bg-primary/10 animate-pulse rounded-2xl" />
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="glass-morphism backdrop-blur-lg border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {post.category}
            </Badge>
          </div>
        </div>

        <div className={featured ? "flex-1 flex flex-col justify-center py-4" : "flex flex-col pt-5 pb-2"}>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span className="font-medium text-foreground">{post.author.name}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <time dateTime={post.publishedAt}>{format(new Date(post.publishedAt), 'MMM dd, yyyy')}</time>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readingTime}
            </span>
          </div>

          <h3 className={featured 
            ? "text-3xl md:text-5xl font-bold heading-display leading-[0.95] mb-4 group-hover:text-primary transition-colors text-balance"
            : "text-xl font-bold leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2"
          }>
            {post.title}
          </h3>

          <p className={featured 
            ? "text-lg text-muted-foreground line-clamp-3 mb-6 max-w-xl"
            : "text-sm text-muted-foreground line-clamp-3 mb-4"
          }>
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center text-sm font-semibold group-hover:underline transition-all">
            Read Article 
            <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
