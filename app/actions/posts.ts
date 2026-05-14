'use server';

/**
 * @file app/actions/posts.ts
 * @description Server actions for managing posts on the filesystem.
 */

import fs from 'fs/promises';
import path from 'path';
import { BlogPost } from '@/types/blog';

const POSTS_FILE_PATH = path.join(process.cwd(), 'data', 'posts.ts');

export async function savePostToFile(newPost: BlogPost) {
  try {
    // Read the current file content
    const content = await fs.readFile(POSTS_FILE_PATH, 'utf-8');
    
    // Find the posts array export
    const arrayStartMatch = content.match(/export const posts: BlogPost\[\] = \[/);
    
    if (!arrayStartMatch) {
      throw new Error("Could not find posts array in data/posts.ts");
    }

    const insertionPoint = arrayStartMatch.index! + arrayStartMatch[0].length;
    
    // Format the new post object as a string
    const postString = `\n  ${JSON.stringify(newPost, null, 2)},`;
    
    // Construct the new content
    const newContent = 
      content.slice(0, insertionPoint) + 
      postString + 
      content.slice(insertionPoint);
    
    // Write back to the file
    await fs.writeFile(POSTS_FILE_PATH, newContent, 'utf-8');
    
    return { success: true };
  } catch (error) {
    console.error("Failed to save post to file:", error);
    return { success: false, error: (error as Error).message };
  }
}
