# Certopus Next.js AI Agent Instructions

This guide provides essential information for AI agents to effectively contribute to the Certopus Next.js codebase.

## 🚀 Project Overview

This is a Next.js application built with TypeScript. The primary goal of the application is to provide digital credentialing services, including certificates and badges. The codebase is currently in a transition phase, migrating from a legacy SCSS styling system to a modern, theme-based approach using Tailwind CSS and `shadcn/ui`.

## 🎨 UI & Styling: A Tale of Two Systems

When making UI changes, it's crucial to use the **new Tailwind CSS theme system**. Avoid using the old SCSS modules.

### The New Way: Tailwind CSS Theme

The new system is well-documented and structured for consistency.

- **Theme Configuration**: `tailwind.config.js` is the source of truth for styling. It's configured with brand colors, fonts, and `shadcn/ui` compatible settings.
- **Design Tokens**: For type-safe styling, import constants from `lib/theme.ts`. This file contains all design tokens like colors, spacing, and typography scales.
- **Global Styles & Components**: `styles/globals.css` defines CSS variables, base styles, and pre-built component classes like `.btn-primary` and `.card-elevated`.
- **CRITICAL READING**: Before starting any UI work, read **`TAILWIND_THEME_GUIDE.md`**. It contains comprehensive examples and patterns for using the new theme.
- **Reusable Components**: The `components/ui/` directory contains new, reusable `shadcn/ui`-style components. Prefer using these components. Example: `components/ui/button.tsx`.

**Pattern: Using the new theme**

```tsx
// In a component
import { Button } from "@/components/ui/button";
import { brandColors } from "@/lib/theme";

const MyComponent = () => (
  <div>
    <h1 className="font-playfair text-4xl text-brand-primary">
      A Themed Header
    </h1>
    <p style={{ padding: brandColors.spacing.md }}>Styled with tokens.</p>
    <Button variant="primary">Click Me</Button>
  </div>
);
```

### The Old Way: Legacy SCSS (to be deprecated)

You will find `.scss` and `.module.sass` files throughout the project (e.g., `assets/main.scss`, `styles/Home.module.sass`). **Do not add new styles using this system.** Your goal should be to migrate existing components to use the new Tailwind theme system when you touch them.

## 🌐 Internationalization (i18n)

We use `next-i18next` for translations.

- **Configuration**: `next-i18next.config.js`.
- **Translation Files**: JSON files are located in `public/locales/{locale}/{namespace}.json`.
- **Loading Translations in Pages**: Use `getStaticProps` or `getServerSideProps` with `serverSideTranslations` to load namespaces.

  ```javascript
  // In a page file (e.g., pages/about.tsx)
  import { serverSideTranslations } from "next-i18next/serverSideTranslations";

  export async function getStaticProps({ locale }) {
    return {
      props: {
        ...(await serverSideTranslations(locale, ["common", "about"])),
      },
    };
  }
  ```

- **Using Translations in Components**: Use the `useTranslation` hook.

  ```tsx
  // In a component
  import { useTranslation } from "next-i18next";

  const MyComponent = () => {
    const { t } = useTranslation("common");
    return <h1>{t("welcomeMessage")}</h1>;
  };
  ```

## 🏗️ Architecture & Patterns

- **Structure**: The project follows a standard Next.js structure.
  - `pages/`: Application routes and data fetching.
  - `components/`: React components, organized by feature (e.g., `components/header`, `components/pricing`).
  - `lib/`: Helper functions, API calls (`lib/api.ts`), and theme definitions.
  - `public/`: Static assets, including images and locales.
- **Routing**: Next.js file-based routing is used.
- **Middleware**: `middleware.ts` handles domain-based routing logic. It inspects the host header to redirect to the appropriate page (e.g., the `/verify` page for custom domains).
- **Data Fetching**: Data is primarily fetched in pages using `getStaticProps` and `getServerSideProps`. Client-side fetching is done using `fetch` or libraries like SWR if needed.

## 🛠️ Developer Workflow

- **Package Manager**: This project uses `pnpm`. Always use `pnpm` for installing or managing dependencies.
- **Development Server**: Run `pnpm dev` to start the local development server.
- **Build**: Run `pnpm build` to create a production build.
- **Linting**: Run `pnpm lint` to check for code quality issues.

## 🔑 Key Files to Reference

- `TAILWIND_THEME_GUIDE.md`: Your guide to the new styling system.
- `lib/theme.ts`: All theme constants and design tokens.
- `tailwind.config.js`: Tailwind CSS configuration.
- `next.config.js`: Next.js configuration, including i18n.
- `middleware.ts`: Custom request routing logic.
- `components/ui/`: Directory for new, reusable UI components.
