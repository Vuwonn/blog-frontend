/**
 * @file data/posts.ts
 * @description Mock data for blog posts.
 * In a production environment, this would be fetched from an API or CMS.
 */

import { BlogPost } from '@/types/blog';

export const authors = {
  jane_doe: {
    id: '1',
    name: 'Jane Doe',
    avatar: 'https://picsum.photos/seed/author1/200/200',
    bio: 'Senior Frontend Developer & Design enthusiast.',
    role: 'Lead Architect',
  },
  john_smith: {
    id: '2',
    name: 'John Smith',
    avatar: 'https://picsum.photos/seed/author2/200/200',
    bio: 'Tech writer and full-stack explorer.',
    role: 'Content Strategist',
  },
};

export const posts: BlogPost[] = [
  {
  "id": "9v0e65vg5",
  "slug": "this-is-for-testing-this-article-pcl-nursing--",
  "title": "this is for testing this article pcl nursing  ",
  "excerpt": "this is the expert setting ",
  "content": "<p>this section is for how to make this implemtn and this is for how to imllemnt new for the   </p>",
  "sections": [
    {
      "title": "fees",
      "content": "<h1>the cost of fee is very high <strong> 5 lakhs to 7 lakhs</strong>  this is the way to implement <br><br></h1><p></p>"
    },
    {
      "title": "eligibility critera",
      "content": "<p>must pass SEE with A+ Grade <br><br>implement with new courses<br></p><p></p>"
    }
  ],
  "category": "Technology",
  "author": {
    "id": "1",
    "name": "Jane Doe",
    "avatar": "https://picsum.photos/seed/author1/200/200",
    "bio": "Senior Frontend Developer & Design enthusiast.",
    "role": "Lead Architect"
  },
  "publishedAt": "2026-05-14T03:25:57.385Z",
  "readingTime": "1 min read",
  "tags": [
    "Technology"
  ],
  "coverImage": "https://picsum.photos/seed/0.3643726252684206/1200/630"
},
  {
  "id": "qe7tvegck",
  "slug": "pcl-nursing-admissison-",
  "title": "PCL Nursing Admissison ",
  "excerpt": "how to check pcl nursing ",
  "content": "<h1>Fee</h1><ul><li><p>it costs upto 75000 to 1 laths <br><br>Eligibility Criteria<br><br>this eligibility criteria for this is very this <br>SEE pass with 2.0  Cgpa<br>must pass SEE with c grate in math science and English<br><br> </p></li></ul><p></p>",
  "category": "notes",
  "author": {
    "id": "1",
    "name": "Jane Doe",
    "avatar": "https://picsum.photos/seed/author1/200/200",
    "bio": "Senior Frontend Developer & Design enthusiast.",
    "role": "Lead Architect"
  },
  "publishedAt": "2026-05-14T03:06:32.431Z",
  "readingTime": "1 min read",
  "tags": [
    "notes"
  ],
  "coverImage": "https://picsum.photos/seed/0.9750303350981476/1200/630"
},
  {
    id: '1',
    slug: 'the-future-of-web-design',
    title: 'The Future of Web Design: Minimalist & Immersive',
    excerpt: 'Explore how minimalism is evolving to create more immersive digital experiences.',
    content: `
      <h2>The Shift Towards Minimalism</h2>
      <p>Web design has seen a significant shift over the past decade. What started as simple flat design has evolved into something far more sophisticated. Minimalism is no longer just about taking things away; it is about intentionality.</p>
      
      <h3>Why It Matters</h3>
      <p>User attention spans are shorter than ever. By removing distractions, we guide the user through a narrative rather than a maze of links. This immersive approach combines whitespace with bold typography to create a lasting impression.</p>
      
      <h3>Key Trends for 2026</h3>
      <ul>
        <li>Micro-interactions that feel organic.</li>
        <li>Dynamic viewport-based typography.</li>
        <li>Layered glassmorphism for depth.</li>
      </ul>
      
      <p>As we move forward, the focus will remain on clarity and performance.</p>
    `,
    coverImage: 'https://picsum.photos/seed/blog1/1200/630',
    category: 'Design',
    author: authors.jane_doe,
    publishedAt: '2026-04-15T10:00:00Z',
    readingTime: '5 min read',
    tags: ['Design', 'UI/UX', 'Trends'],
  },
  {
    id: '2',
    slug: 'mastering-tailwind-v4',
    title: 'Mastering Tailwind CSS v4: The New Era of Styling',
    excerpt: 'A deep dive into the latest features of Tailwind CSS v4 and how it changes the game.',
    content: `
      <h2>Welcome to v4</h2>
      <p>Tailwind CSS v4 introduces a revolutionary engine that is faster and more flexible than ever. With the move to a fully PostCSS-based setup, the configuration surface has changed, allowing for more powerful dynamic styling.</p>
      
      <h3>Performance First</h3>
      <p>The new engine generates CSS even faster, making it perfect for large-scale enterprise applications. The zero-config approach for most projects means you can spend more time building and less time configuring.</p>
      
      <blockquote>"Tailwind v4 is the biggest jump in developer experience since the original release."</blockquote>
      
      <p>We see a lot of improvements in how variables are handled and how the JIT engine processes utility classes.</p>
    `,
    coverImage: 'https://picsum.photos/seed/blog2/1200/630',
    category: 'Technology',
    author: authors.john_smith,
    publishedAt: '2026-04-20T14:30:00Z',
    readingTime: '8 min read',
    tags: ['Tailwind', 'CSS', 'Development'],
  },
  {
    id: '3',
    slug: 'maximizing-productivity-with-ai',
    title: 'Maximizing Productivity with AI Tools',
    excerpt: 'How to integrate AI into your daily workflow to save hours of manual work.',
    content: `
      <h2>The AI Revolution</h2>
      <p>Artificial Intelligence is no longer just a buzzword. It is a practical tool that can augment human capability. From code generation to automated content scheduling, the possibilities are endless.</p>
      
      <h3>Practical Applications</h3>
      <p>One of the most effective ways to use AI is in drafting initial content and generating test cases for software development. This allows developers to focus on high-level architecture rather than repetitive tasks.</p>
    `,
    coverImage: 'https://picsum.photos/seed/blog3/1200/630',
    category: 'Productivity',
    author: authors.jane_doe,
    publishedAt: '2026-04-25T09:00:00Z',
    readingTime: '4 min read',
    tags: ['AI', 'Productivity', 'Tools'],
  },
];
