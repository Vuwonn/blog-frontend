'use client';

import * as React from 'react';
import { usePosts } from '@/hooks/use-posts';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Share2, Twitter, Linkedin, Facebook, Loader2 } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';

export default function PostPage() {
  const { slug } = useParams() as { slug: string };
  const { posts, isLoading } = usePosts();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd post={post} />
      <Navbar />

      <main className="flex-1">
        {/* Article Hero */}
        <article className="pt-10 pb-20">
          <div className="container max-w-4xl mx-auto px-4">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to feed
            </Link>

            <div className="space-y-6 mb-10">
              <Badge variant="secondary" className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-primary/10 text-primary border-none">
                {post.category}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-black heading-display leading-[0.95] tracking-tighter text-balance">
                {post.title}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-balance">
                {post.excerpt}
              </p>

            </div>

            <div className="relative aspect-[16/9] w-full mb-12 shadow-2xl shadow-primary/10">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                priority
                className="object-cover rounded-3xl"
                referrerPolicy="no-referrer"
              />
            </div>

                {/* Content Render */}
                <div 
                  className="prose prose-lg dark:prose-invert max-w-none 
                    prose-headings:heading-display prose-headings:font-bold prose-headings:tracking-tight
                    prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                    prose-p:leading-relaxed prose-p:text-muted-foreground
                    prose-ul:list-disc prose-ul:ml-6
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:italic prose-blockquote:bg-secondary/30 prose-blockquote:p-6 prose-blockquote:rounded-r-xl"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Additional Sections */}
                {post.sections && post.sections.length > 0 && (
                  <div className="mt-12 space-y-16">
                    {post.sections.map((section, idx) => (
                      <section key={idx} className="space-y-6">
                        <h2 className="text-3xl font-black heading-display tracking-tight text-foreground">
                          {section.title}
                        </h2>
                        <div 
                          className="prose prose-lg dark:prose-invert max-w-none 
                            prose-headings:heading-display prose-headings:font-bold prose-headings:tracking-tight
                            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                            prose-p:leading-relaxed prose-p:text-muted-foreground
                            prose-ul:list-disc prose-ul:ml-6
                            prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:italic prose-blockquote:bg-secondary/30 prose-blockquote:p-6 prose-blockquote:rounded-r-xl"
                          dangerouslySetInnerHTML={{ __html: section.content }}
                        />
                      </section>
                    ))}
                  </div>
                )}

                <div className="mt-16 pt-12 border-t flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="px-3 py-1 rounded-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                      #{tag}
                    </Badge>
                  ))}
                </div>

          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
