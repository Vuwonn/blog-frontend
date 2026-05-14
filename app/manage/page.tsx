/**
 * @file app/manage/page.tsx
 * @description Simulation of a content management dashboard.
 */

'use client';

import * as React from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, LayoutGrid, FileText, Settings, Search, Trash2, Edit2, Sparkles, CheckCircle2, Folder, PlusCircle, X, Loader2 } from 'lucide-react';
import { posts as initialPosts, authors } from '@/data/posts';
import { format } from 'date-fns';
import { usePosts } from '@/hooks/use-posts';
import { useCategories } from '@/hooks/use-categories';
import TipTapEditor from '@/components/blog/editor';
import { BlogPost } from '@/types/blog';
import { savePostToFile } from '@/app/actions/posts';
import { useRouter } from 'next/navigation';

const postSchema = z.object({
  title: z.string().min(10, "Title must be at least 10 characters"),
  excerpt: z.string().min(20, "Excerpt must be at least 20 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  category: z.string(),
  coverImage: z.string().url().optional().or(z.string().length(0)),
  sections: z.array(z.object({
    title: z.string().min(1, "Section title is required"),
    content: z.string().min(1, "Section content is required"),
  })).optional(),
});

type PostFormValues = z.infer<typeof postSchema>;

export default function ManagePage() {
  const router = useRouter();
  const [isAuthLoading, setIsAuthLoading] = React.useState(true);

  React.useEffect(() => {
    const isAuth = localStorage.getItem('lumina_auth');
    if (!isAuth) {
      router.push('/manage/login');
    } else {
      setIsAuthLoading(false);
    }
  }, [router]);

  const [activeTab, setActiveTab] = React.useState<'list' | 'create' | 'categories'>('list');
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [newCategory, setNewCategory] = React.useState('');
  const { posts: localPosts, addPost, deletePost: hookDeletePost } = usePosts();
  const { categories, addCategory, deleteCategory } = useCategories();

  const { register, handleSubmit, formState: { errors }, reset, control } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      category: 'Technology',
      content: '',
      coverImage: '',
      sections: [{ title: '', content: '' }],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "sections",
  });

  const onSubmit = async (data: PostFormValues) => {
    const newPost: BlogPost = {
      id: Math.random().toString(36).substr(2, 9),
      slug: data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      sections: data.sections,
      category: data.category as any,
      author: authors.jane_doe, // Defaulting to current user
      publishedAt: new Date().toISOString(),
      readingTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`,
      tags: [data.category],
      coverImage: data.coverImage || `https://picsum.photos/seed/${Math.random()}/1200/630`,
    };

    // Save to local state/storage
    addPost(newPost);
    
    // Save to file (Server Action)
    const result = await savePostToFile(newPost);
    
    if (result.success) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setActiveTab('list');
        reset();
      }, 2000);
    } else {
      alert("Failed to save post to file: " + result.error);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      hookDeletePost(id);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('lumina_auth');
    router.push('/manage/login');
  };

  if (isAuthLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Authenticating Studio...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 bg-secondary/10 py-12">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black heading-display tracking-tighter">STUDIO DASHBOARD</h1>
              <p className="text-muted-foreground mt-1">Manage your stories, insights, and digital assets.</p>
            </div>
            <div className="flex items-center gap-2">
               <Button 
                 variant="ghost"
                 onClick={handleLogout}
                 className="rounded-full text-destructive hover:bg-destructive/10"
               >
                 Logout
               </Button>
               <Button 
                variant={activeTab === 'list' ? "default" : "ghost"}
                onClick={() => setActiveTab('list')}
                className="rounded-full"
               >
                 <LayoutGrid className="mr-2 h-4 w-4" /> Posts
               </Button>
               <Button 
                variant={activeTab === 'create' ? "default" : "ghost"}
                onClick={() => setActiveTab('create')}
                className="rounded-full"
               >
                 <Plus className="mr-2 h-4 w-4" /> New Post
               </Button>
               <Button 
                variant={activeTab === 'categories' ? "default" : "ghost"}
                onClick={() => setActiveTab('categories')}
                className="rounded-full"
               >
                 <Folder className="mr-2 h-4 w-4" /> Categories
               </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <aside className="hidden lg:block space-y-2">
              <div className="p-4 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 mb-6">
                 <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Local Storage</p>
                 <div className="flex justify-between text-sm font-bold mb-1">
                   <span>Post Count</span>
                   <span>{localPosts.length}</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                   <div className="w-[100%] h-full bg-white" />
                 </div>
              </div>
              
              <Button variant="ghost" className="w-full justify-start rounded-xl py-6 hover:bg-secondary/50 font-bold">
                <FileText className="mr-3 h-5 w-5" /> All Content
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start rounded-xl py-6 hover:bg-secondary/50 font-bold ${activeTab === 'categories' ? 'bg-secondary/50' : ''}`}
                onClick={() => setActiveTab('categories')}
              >
                <Folder className="mr-3 h-5 w-5" /> Categories
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-xl py-6 hover:bg-secondary/50 font-bold opacity-50">
                <Sparkles className="mr-3 h-5 w-5" /> AI Drafts
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-xl py-6 hover:bg-secondary/50 font-bold opacity-50">
                <Settings className="mr-3 h-5 w-5" /> Site Settings
              </Button>
            </aside>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {activeTab === 'list' ? (
                <div className="space-y-6">
                   <div className="relative">
                     <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input 
                      placeholder="Search posts locally..." 
                      className="pl-12 rounded-2xl h-14 bg-background border-none shadow-sm focus-visible:ring-primary/20"
                     />
                   </div>

                   <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="border-b bg-secondary/30">
                              <th className="p-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">Article</th>
                              <th className="p-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</th>
                              <th className="p-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                              <th className="p-6 text-xs font-bold uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {localPosts.map((post) => (
                              <tr key={post.id} className="border-b hover:bg-secondary/20 transition-colors group">
                                <td className="p-6">
                                  <div className="flex items-center gap-4">
                                    <div className="relative w-16 h-10 rounded-lg overflow-hidden flex-shrink-0">
                                      <Image src={post.coverImage} fill alt="" className="object-cover" />
                                    </div>
                                    <div>
                                      <p className="font-bold text-sm line-clamp-1">{post.title}</p>
                                      <p className="text-xs text-muted-foreground">Published {format(new Date(post.publishedAt), 'MMM dd, yyyy')}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-6">
                                  <Badge variant="outline" className="rounded-full font-bold uppercase text-[10px] tracking-widest">
                                    {post.category}
                                  </Badge>
                                </td>
                                <td className="p-6">
                                  <div className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Live
                                  </div>
                                </td>
                                <td className="p-6 text-right">
                                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-primary/10 hover:text-primary">
                                      <Edit2 className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="icon" 
                                      className="rounded-full h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                                      onClick={() => handleDelete(post.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                   </Card>
                 </div>
              ) : activeTab === 'categories' ? (
                <div className="space-y-8">
                  <Card className="rounded-[2.5rem] border-none shadow-xl overflow-hidden p-8 md:p-12 glass-morphism">
                    <div className="space-y-6">
                      <h2 className="text-3xl font-black heading-display tracking-tighter uppercase">Manage Categories</h2>
                      <p className="text-muted-foreground">Add or remove categories to organize your content.</p>
                      
                      <div className="flex gap-4">
                        <Input 
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          placeholder="New category name..."
                          className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary font-bold"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              if (newCategory.trim()) {
                                addCategory(newCategory.trim());
                                setNewCategory('');
                              }
                            }
                          }}
                        />
                        <Button 
                          onClick={() => {
                            if (newCategory.trim()) {
                              addCategory(newCategory.trim());
                              setNewCategory('');
                            }
                          }}
                          className="h-14 w-14 rounded-2xl flex-shrink-0"
                        >
                          <PlusCircle className="h-6 w-6" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {categories.map((cat) => (
                          <div 
                            key={cat}
                            className="group relative flex items-center justify-between p-4 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all shadow-sm"
                          >
                            <span className="font-bold text-sm truncate pr-6">{cat}</span>
                            <button 
                              onClick={() => deleteCategory(cat)}
                              className="absolute right-3 p-1 rounded-full bg-destructive/10 text-destructive opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-white"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              ) : (
                <Card className="rounded-[2.5rem] border-none shadow-xl overflow-hidden p-8 md:p-12 glass-morphism">
                  {isSuccess ? (
                    <div className="py-20 flex flex-col items-center text-center space-y-6">
                      <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center animate-bounce">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h2 className="text-3xl font-bold heading-display">Story Published!</h2>
                      <p className="text-muted-foreground">Your article is saved locally and visible in your feed.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                       <div className="space-y-6">
                          <h2 className="text-3xl font-black heading-display tracking-tighter">CRAFT YOUR STORY</h2>
                          
                          <div className="space-y-4">
                            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Title</label>
                            <Input 
                              {...register('title')}
                              placeholder="Enter a compelling title..." 
                              className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary text-xl font-bold"
                            />
                            {errors.title && <p className="text-xs text-destructive font-bold ml-1">{errors.title.message}</p>}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4 text-left">
                              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Category</label>
                              <select 
                                {...register('category')}
                                className="w-full h-14 rounded-2xl bg-secondary/30 border-none px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                              >
                                {categories.map(cat => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))}
                              </select>
                            </div>
                            <div className="space-y-4">
                              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Cover Image URL (Optional)</label>
                              <Input 
                                {...register('coverImage')}
                                placeholder="https://source.unsplash.com/..." 
                                className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary font-mono text-xs"
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Excerpt</label>
                            <Input 
                              {...register('excerpt')}
                              placeholder="Quick summary for the feed..." 
                              className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary"
                            />
                            {errors.excerpt && <p className="text-xs text-destructive font-bold ml-1">{errors.excerpt.message}</p>}
                          </div>

                          <div className="space-y-4">
                            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Content</label>
                            <Controller
                              name="content"
                              control={control}
                              render={({ field }) => (
                                <TipTapEditor 
                                  content={field.value || ''} 
                                  onChange={field.onChange} 
                                />
                              )}
                            />
                            {errors.content && <p className="text-xs text-destructive font-bold ml-1">{errors.content.message}</p>}
                          </div>

                          <div className="pt-8 space-y-8">
                            <div className="flex items-center justify-between">
                              <h3 className="text-xl font-bold heading-display uppercase tracking-wider">Additional Sections</h3>
                              <Button 
                                type="button" 
                                variant="outline" 
                                size="sm" 
                                onClick={() => append({ title: '', content: '' })}
                                className="rounded-full"
                              >
                                <Plus className="mr-2 h-4 w-4" /> Add Section
                              </Button>
                            </div>

                            <div className="space-y-12">
                              {fields.map((field, index) => (
                                <div key={field.id} className="relative p-8 rounded-3xl bg-secondary/20 border border-white/10 space-y-6">
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-black text-primary/40 uppercase tracking-widest">Section {index + 1}</span>
                                    <Button 
                                      type="button" 
                                      variant="ghost" 
                                      size="icon" 
                                      onClick={() => remove(index)}
                                      className="text-destructive hover:bg-destructive/10 rounded-full"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>

                                  <div className="space-y-4">
                                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Section Title</label>
                                    <Input 
                                      {...register(`sections.${index}.title` as const)}
                                      placeholder="Subheading..." 
                                      className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary font-bold"
                                    />
                                    {errors.sections?.[index]?.title && <p className="text-xs text-destructive font-bold ml-1">{errors.sections[index]?.title?.message}</p>}
                                  </div>

                                  <div className="space-y-4">
                                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Section Content</label>
                                    <Controller
                                      name={`sections.${index}.content` as const}
                                      control={control}
                                      render={({ field }) => (
                                        <TipTapEditor 
                                          content={field.value || ''} 
                                          onChange={field.onChange} 
                                        />
                                      )}
                                    />
                                    {errors.sections?.[index]?.content && <p className="text-xs text-destructive font-bold ml-1">{errors.sections[index]?.content?.message}</p>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                       </div>

                       <div className="flex justify-end gap-4 pt-6 border-t border-white/10">
                          <Button 
                            type="button"
                            variant="ghost" 
                            className="rounded-full px-10 h-14 font-bold"
                            onClick={() => setActiveTab('list')}
                          >
                            Cancel
                          </Button>
                          <Button 
                            type="submit"
                            className="rounded-full px-12 h-14 font-bold shadow-xl shadow-primary/20"
                          >
                            Publish Article
                          </Button>
                       </div>
                    </form>
                  )}
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
