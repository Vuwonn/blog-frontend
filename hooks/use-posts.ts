/**
 * @file hooks/use-posts.ts
 * @description Hook to manage posts with LocalStorage persistence.
 */

import { useState, useEffect } from 'react';
import { posts as initialPosts } from '@/data/posts';
import { BlogPost } from '@/types/blog';

export function usePosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('lumina_posts');
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local posts", e);
        setPosts(initialPosts);
      }
    } else {
      setPosts(initialPosts);
    }
    setIsLoading(false);
  }, []);

  const addPost = (post: BlogPost) => {
    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem('lumina_posts', JSON.stringify(updated));
  };

  const deletePost = (id: string) => {
    const updated = posts.filter(p => p.id !== id);
    setPosts(updated);
    localStorage.setItem('lumina_posts', JSON.stringify(updated));
  };

  return { posts, addPost, deletePost, isLoading };
}
