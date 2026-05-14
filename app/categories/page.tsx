/**
 * @file app/categories/page.tsx
 * @description Categories overview page.
 */

import { posts } from '@/data/posts';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Badge } from '@/components/ui/badge';
import { Category } from '@/types/blog';
import Link from 'next/link';
import { LayoutGrid, ArrowRight, Layers } from 'lucide-react';

export default function CategoriesPage() {
  // Aggregate categories and post counts
  const categoryStats = posts.reduce((acc, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const allCategories = Object.entries(categoryStats).map(([name, count]) => ({
    name: name as Category,
    count,
    image: posts.find(p => p.category === name)?.coverImage || 'https://picsum.photos/seed/default/800/600',
  }));

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section className="relative pt-20 pb-16 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="container max-w-7xl mx-auto px-4">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Layers className="h-3 w-3" />
                Knowledge Base
              </div>
              <h1 className="text-5xl md:text-7xl font-black heading-display leading-[0.9] tracking-tighter">
                BROWSE BY TOPIC
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                Explore our curated collection of insights organized by industry and interest.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="pb-24">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allCategories.map((cat) => (
                <Link key={cat.name} href={`/blog?category=${cat.name}`} className="group relative h-80 rounded-[2.5rem] overflow-hidden bg-secondary shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl">
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0 bg-black/40 z-10 transition-colors group-hover:bg-black/20" />
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Content */}
                  <div className="relative z-20 h-full p-8 flex flex-col justify-end">
                    <div className="space-y-2">
                      <Badge className="bg-white/20 backdrop-blur-md border-white/20 text-white font-bold uppercase tracking-widest pointer-events-none">
                        {cat.count} {cat.count === 1 ? 'Article' : 'Articles'}
                      </Badge>
                      <h3 className="text-4xl font-black text-white heading-display leading-tight tracking-tighter uppercase italic">
                        {cat.name}
                      </h3>
                      <div className="flex items-center text-white/80 font-bold text-sm pt-2 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        View Category <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

              {/* View All Card */}
              <Link href="/blog" className="group relative h-80 rounded-[2.5rem] overflow-hidden bg-primary p-8 flex flex-col justify-between border-4 border-primary transition-all hover:bg-transparent">
                 <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white transition-colors group-hover:bg-primary group-hover:text-white">
                    <LayoutGrid className="h-8 w-8" />
                 </div>
                 <div>
                    <h3 className="text-4xl font-black text-white heading-display leading-none tracking-tighter uppercase transition-colors group-hover:text-primary">
                      EXPLORE <br /> EVERYTHING
                    </h3>
                    <p className="text-white/60 mt-4 font-medium transition-colors group-hover:text-muted-foreground">
                      Access the full library of articles, tutorials and deep-dives.
                    </p>
                 </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
