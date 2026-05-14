'use client';

import { usePosts } from '@/hooks/use-posts';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { BlogCard } from '@/components/blog/blog-card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { posts, isLoading } = usePosts();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Use the first post as featured
  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <section className="pt-20 pb-10">
          <div className="container max-w-7xl mx-auto px-4">
            {/* Featured Post */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground px-1 border-l-4 border-primary">
                  Featured Article
                </h2>
              </div>
              <BlogCard post={featuredPost} featured />
            </div>
          </div>
        </section>

        {/* Latest Feed */}
        <section className="py-20 bg-secondary/20">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="pb-12 border-b mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold heading-display mb-2">Recent Stories</h2>
                <p className="text-muted-foreground">The latest updates from our editorial team.</p>
              </div>
              <Link href="/blog" className="group flex items-center text-sm font-bold text-primary hover:underline">
                View All Posts
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
              {remainingPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            
            {/* Call to Action */}
            <div className="mt-24 glass-morphism rounded-[2.5rem] p-8 md:p-16 flex flex-col items-center text-center overflow-hidden relative">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              
              <h3 className="text-3xl md:text-5xl font-bold heading-display mb-6 tracking-tight">
                Ready to share your own story?
              </h3>
              <p className="text-lg text-muted-foreground max-w-xl mb-8">
                Join our community of guest contributors and share your technical insights with the world.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="rounded-full px-10">Get Published</Button>
                <Button variant="ghost" size="lg" className="rounded-full px-10">Learn More</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
