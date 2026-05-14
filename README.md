# Lumina Blog | Technical Documentation

## 🚀 Overview
Lumina is a production-grade blog platform built with **Next.js 15**, **TypeScript**, and **Tailwind CSS v4**. It features a design-first approach, utilizing professional typography, dark mode, and SEO optimization.

## 📁 Project Structure (Senior Architect Level)

```text
/app
  ├── (auth)          # Authentication routes (future-proofing)
  ├── blog            # Single post dynamic routes
  ├── manage          # Content management simulation
  ├── layout.tsx      # Root layout with ThemeProvider & Fonts
  └── globals.css     # Tailwind v4 configuration & design system
/components
  ├── layout          # Navigation, Footer, Global UI
  ├── blog            # Post cards, feeds, content rendering
  ├── ui              # shadcn base components
  └── theme-provider  # Next-themes implementation
/data
  └── posts.ts        # Modular dummy data for decoupling UI from Backend
/lib
  └── utils.ts        # Styling and formatting utilities
/types
  └── blog.ts         # Global interface definitions
/public               # Static assets & icons
```

## 🛠 Design System
- **Typography**: `Inter` (Sans) for UI clarity, `Playfair Display` (Serif) for editorial impact.
- **Theming**: System-aware Dark Mode using `next-themes`.
- **Glassmorphism**: UI components utilize backdrop blurs and semi-transparent layers for a modern "Apple-style" feel.

## 🧪 Testing Strategy
To ensure reliability in a production environment, the following testing pillars are recommended:

1. **Unit Testing (Vitest/Jest)**: Testing individual utility functions (lib/utils.ts) and pure data processors.
2. **Component Testing (Playwright/Cypress)**: Verifying UI state changes in components like `ThemeToggle` and `Navbar`.
3. **E2E Testing (Playwright)**: testing critical user flows:
   - Navigation from Feed to Post.
   - Theme switching persistency.
   - Form validation in the "Manage" dashboard.
4. **Accessibility (Axe)**: Ensuring WCAG 2.1 compliance for color contrast and ARIA labels.

## 📈 Scalability
- **Data Fetching**: Designed to easily swap `posts.ts` with a real database (Firestore/Supabase) or Headless CMS (Contentful/Sanity).
- **Styles**: Tailwind v4's modular nature allows for easy design system updates via `globals.css`.
- **SEO**: Dynamic metadata generation in every route for optimal search engine ranking.

---
*Created by Lumina Senior Engineering Team*
