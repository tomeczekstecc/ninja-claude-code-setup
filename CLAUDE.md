# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application with TypeScript, using the App Router architecture. The project includes:
- **Next.js 16.0.0** with React 19.2.0
- **TypeScript** with strict mode enabled
- **Tailwind CSS v4** for styling
- **shadcn/ui** component library (New York style, stone color theme)
- **next-themes** for light/dark mode theming
- **Lucide React** for icons
- **ESLint** with Next.js configuration
- **App Router** (not Pages Router)
- **src/ directory structure** for organization
- **pnpm** as package manager

## Development Commands

```bash
# Start development server (http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Start production server (run after build)
pnpm start

# Run ESLint
pnpm lint

# Install dependencies
pnpm install

# Add a new package
pnpm add <package-name>
```

## Project Structure

- `src/app/` - App Router pages and layouts (React Server Components by default)
  - `layout.tsx` - Root layout component with ThemeProvider
  - `page.tsx` - Home page component (/)
  - `about/page.tsx` - About page (/about)
  - `avatars/page.tsx` - Avatar component showcase page (/avatars)
  - `globals.css` - Global styles with Tailwind directives and theme variables
- `src/components/` - Reusable components
  - `theme-provider.tsx` - next-themes provider wrapper (Client Component)
  - `theme-toggle.tsx` - Theme toggle button with Sun/Moon icons (Client Component)
  - `avatar-with-status.tsx` - Enhanced avatar component with size variants and status indicators (Client Component)
  - `ui/` - shadcn/ui components
    - `avatar.tsx` - Base avatar component (shadcn/ui)
- `src/lib/` - Utility functions and helpers
  - `utils.ts` - Common utilities (cn helper)
- `src/` - Source directory root
- `public/` - Static assets (served from root)
- `@/*` - TypeScript path alias that maps to `./src/*`

## Key Configuration

### TypeScript
- Strict mode enabled
- Path alias: `@/*` → `./src/*`
- JSX runtime: react-jsx
- Target: ES2017

### Styling
- Tailwind CSS v4 configured with PostCSS
- Global styles in `src/app/globals.css`

### ESLint
- Uses `eslint-config-next` for Next.js best practices
- Configuration in `eslint.config.mjs`

### shadcn/ui
- **Style**: New York (more modern, cleaner look compared to Default)
- **Base Color**: Stone (warm, neutral color palette)
- **Configuration**: `components.json` at project root
- **Component location**: `src/components/ui/`
- **Utils**: `src/lib/utils.ts` (cn helper for merging classNames)
- **Icons**: Uses Lucide React icons

#### Adding Components
```bash
# Add a specific component (e.g., button, card, dialog)
npx shadcn@latest add button

# Add multiple components at once
npx shadcn@latest add button card dialog
```

#### Path Aliases
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/ui` → `src/components/ui`
- `@/hooks` → `src/hooks`

### Theming (Dark/Light Mode)
- **Library**: next-themes (handles theme switching and persistence)
- **Default**: System preference (automatically detects user's OS theme)
- **Modes**: Light, Dark, System
- **Implementation**:
  - `ThemeProvider` wraps the app in `layout.tsx`
  - Theme applied via `class` attribute on `<html>` element
  - CSS variables in `globals.css` define colors for both modes
  - `ThemeToggle` component uses Lucide icons (Sun/Moon)
- **Usage in components**:
  ```tsx
  import { useTheme } from "next-themes"

  const { theme, setTheme } = useTheme()
  // theme: "light" | "dark" | "system"
  // setTheme("dark") or setTheme("light")
  ```

## Architecture Notes

- **App Router**: Uses the new App Router (not Pages Router). Routes are defined by folder structure in `src/app/`
- **React Server Components**: Components in `src/app/` are Server Components by default. Use `"use client"` directive for Client Components
- **File-based Routing**: Each folder in `src/app/` can contain:
  - `page.tsx` - Route UI
  - `layout.tsx` - Shared layout
  - `loading.tsx` - Loading UI
  - `error.tsx` - Error handling
  - `not-found.tsx` - 404 UI
- when using icons use Lucide Library
- whem creating new page add a link in main page