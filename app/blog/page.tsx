/**
 * @file app/blog/page.tsx
 * @description All blog posts listing page with category filtering.
 */

'use client';

import * as React from 'react';
import { usePosts } from '@/hooks/use-posts';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { BlogCard } from '@/components/blog/blog-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useCategories } from '@/hooks/use-categories';
import { Category } from '@/types/blog';

import { Suspense } from 'react';

function BlogContent() {
  const { posts, isLoading: postsLoading } = usePosts();
  const { categories, isLoading: categoriesLoading } = useCategories();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const allCategories = ['All', ...categories];
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  const isLoading = postsLoading || categoriesLoading;

  React.useEffect(() => {
    if (categoryParam && allCategories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam, allCategories]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section className="relative pt-16 pb-14 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="container max-w-7xl mx-auto px-4">
            <div className="flex flex-col items-center text-center space-y-4 mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <BookOpen className="h-3 w-3" />
                All Articles
              </div>
              <h1 className="text-5xl md:text-7xl font-black heading-display leading-[0.9] tracking-tighter">
                THE FULL ARCHIVE
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                Browse every story, tutorial, and insight from our editorial team.
              </p>
            </div>

            {/* Search */}
            <div className="relative max-w-xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles, tags, topics..."
                className="pl-12 h-14 rounded-2xl bg-background border shadow-sm focus-visible:ring-primary/20 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="focus:outline-none"
                >
                  <Badge
                    variant={selectedCategory === cat ? 'default' : 'outline'}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer transition-all ${
                      selectedCategory === cat
                        ? 'shadow-md shadow-primary/20'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    {cat}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="pb-24 bg-secondary/10">
          <div className="container max-w-7xl mx-auto px-4">
            {filteredPosts.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground font-medium mb-8">
                  Showing{' '}
                  <span className="font-bold text-foreground">{filteredPosts.length}</span>{' '}
                  {filteredPosts.length === 1 ? 'article' : 'articles'}
                  {selectedCategory !== 'All' && (
                    <> in <span className="font-bold text-foreground">{selectedCategory}</span></>
                  )}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                  {filteredPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold heading-display">No articles found</h3>
                <p className="text-muted-foreground max-w-sm">
                  Try a different search term or category filter.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <BlogContent />
    </Suspense>
  );
}
