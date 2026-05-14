/**
 * @file hooks/use-categories.ts
 * @description Hook to manage blog categories with LocalStorage persistence.
 */

import { useState, useEffect } from 'react';

const INITIAL_CATEGORIES = [
  'Technology',
  'Design',
  'Tutorial',
  'Productivity',
  'Lifestyle'
];

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('lumina_categories');
    if (saved) {
      try {
        setCategories(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local categories", e);
        setCategories(INITIAL_CATEGORIES);
      }
    } else {
      setCategories(INITIAL_CATEGORIES);
    }
    setIsLoading(false);
  }, []);

  const addCategory = (category: string) => {
    if (categories.includes(category)) return;
    const updated = [...categories, category];
    setCategories(updated);
    localStorage.setItem('lumina_categories', JSON.stringify(updated));
  };

  const deleteCategory = (category: string) => {
    const updated = categories.filter(c => c !== category);
    setCategories(updated);
    localStorage.setItem('lumina_categories', JSON.stringify(updated));
  };

  return { categories, addCategory, deleteCategory, isLoading };
}
