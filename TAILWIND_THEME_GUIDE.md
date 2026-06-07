# Certopus Tailwind CSS Theme Setup Guide

## 🎨 Overview

This document outlines the complete Tailwind CSS theme architecture for Certopus. The setup is based on the brand colors from the Certopus logo:

- **Primary (Dark Blue)**: `#011E53`
- **Secondary (Orange)**: `#FF6E30`

Additional colors (Teal `#34585A` and Burgundy `#AB5762`) are available as CSS variables but not part of the semantic theme system.

---

## 📁 File Structure

```
certopus-nextjs/
├── tailwind.config.js          # Main Tailwind configuration
├── styles/
│   └── globals.css             # Global styles with CSS variables & components
├── lib/
│   ├── fonts.ts                # Font configuration for Next.js
│   ├── theme.ts                # Theme constants and design tokens
│   └── utils.ts                # Utility functions (cn helper)
└── components/
    └── ui/                     # shadcn/ui components
```

---

## 🚀 Quick Start

### 1. Update Your Root Layout

Update `pages/_app.js` to include font variables:

```typescript
import type { AppProps } from "next/app";
import { inter, playfairDisplay } from "@/lib/fonts";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${playfairDisplay.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
```

### 2. Install Required Dependencies

```bash
pnpm install clsx tailwind-merge
```

---

## 🎨 Color System

### Primary Theme Colors

Use these for your main UI components:

```tsx
// Primary (Dark Blue) - Main brand color
<button className="bg-brand-primary text-white">Primary Button</button>
<button className="bg-brand-primary-light">Lighter Primary</button>
<button className="bg-brand-primary-dark">Darker Primary</button>

// Secondary (Orange) - Accent color
<button className="bg-brand-secondary text-white">Secondary Button</button>
<button className="bg-brand-secondary-light">Lighter Secondary</button>
<button className="bg-brand-secondary-dark">Darker Secondary</button>
```

### Semantic Colors (shadcn/ui compatible)

For components using the shadcn/ui system:

```tsx
<Button variant="default">Uses hsl(var(--primary))</Button>
<Button variant="secondary">Uses hsl(var(--secondary))</Button>
<Button variant="destructive">Uses hsl(var(--destructive))</Button>
```

### Additional Brand Colors (Direct Use)

For special use cases (not part of semantic theme):

```tsx
// Using Tailwind classes
<div className="bg-certopus-teal">Teal Background</div>
<div className="bg-certopus-burgundy">Burgundy Background</div>
<div className="bg-certopus-light">Light Background</div>
<div className="bg-certopus-dark">Dark Background</div>

// Using CSS variables
<div style={{ backgroundColor: 'var(--certopus-teal)' }}>Teal Box</div>
```

---

## 📝 Typography

### Font Families

```tsx
// Sans-serif (Inter) - Default body text
<p className="font-inter">Body text with Inter</p>
<p className="font-sans">Also uses Inter</p>

// Serif (Playfair Display) - Headings (auto-applied to h1-h6)
<h1 className="font-playfair">Heading with Playfair</h1>
<h2 className="font-serif">Also uses Playfair</h2>

// Signature fonts (for certificates)
<p className="font-signature-greatVibes">Great Vibes Signature</p>
<p className="font-signature-pinyon">Pinyon Script Signature</p>
```

### Font Sizes

```tsx
<p className="text-xs">Extra small - 12px</p>
<p className="text-sm">Small - 14px</p>
<p className="text-base">Base - 16px</p>
<p className="text-lg">Large - 18px</p>
<p className="text-xl">Extra Large - 20px</p>
<p className="text-2xl">2XL - 24px</p>
<p className="text-3xl">3XL - 30px</p>
<p className="text-4xl">4XL - 36px</p>
<p className="text-5xl">5XL - 48px</p>
```

---

## 🧩 Pre-built Component Classes

### Buttons

```tsx
// Primary button (Dark Blue)
<button className="btn-primary">Primary Action</button>

// Secondary button (Orange)
<button className="btn-secondary">Secondary Action</button>

// Outline buttons
<button className="btn-outline-primary">Outline Primary</button>
<button className="btn-outline-secondary">Outline Secondary</button>
```

**Custom Button Example:**

```tsx
<button className="bg-brand-primary hover:bg-brand-primary-light text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-md hover:shadow-primary-glow">
  Custom Button
</button>
```

### Cards

```tsx
// Elevated card with shadow
<div className="card-elevated">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</div>

// Glass effect card
<div className="card-glass">
  <h3>Glass Card</h3>
  <p>With backdrop blur effect</p>
</div>

// Custom card
<div className="bg-card rounded-2xl shadow-soft p-6">
  <h3>Custom Card</h3>
</div>
```

### Text Gradients

```tsx
// Primary gradient (Blue shades)
<h1 className="heading-gradient-primary">
  Gradient Heading
</h1>

// Brand gradient (Blue to Orange)
<h1 className="heading-gradient-brand">
  Multi-color Gradient
</h1>
```

### Containers

```tsx
// Responsive container with proper padding
<div className="container-custom">
  {/* Your content */}
</div>

// Standard Tailwind container
<div className="container mx-auto px-4 sm:px-6 lg:px-8">
  {/* Your content */}
</div>
```

---

## 🎭 Utility Classes

### Gradients

```tsx
// Primary gradient background
<div className="gradient-primary">Primary Gradient</div>

// Secondary gradient background
<div className="gradient-secondary">Secondary Gradient</div>

// Multi-color brand gradient
<div className="gradient-brand">Brand Gradient</div>

// Soft neutral gradient
<div className="gradient-soft">Soft Gradient</div>
```

### Glass Effects

```tsx
<div className="glass-effect rounded-2xl p-6">
  Glassmorphism effect with backdrop blur
</div>
```

### Scrollbar Utilities

```tsx
// Hide scrollbar
<div className="hide-scrollbar overflow-y-auto">
  Long scrollable content
</div>

// Smooth scrolling
<div className="scroll-smooth">
  Smooth scroll behavior
</div>
```

---

## 🌙 Dark Mode

Dark mode is configured with the `class` strategy. Add the `dark` class to toggle:

```tsx
<html className={darkMode ? 'dark' : ''}>
```

All theme colors automatically adapt to dark mode through CSS variables.

---

## 🎬 Animations

### Pre-configured Animations

```tsx
// Fade in from bottom
<div className="animate-fadeIn">Fades in</div>

// Fade in and move up
<div className="animate-fadeInUp">Fades in from bottom</div>

// Slide in from left
<div className="animate-slideIn">Slides in</div>

// Slide in from right
<div className="animate-slideInRight">Slides in from right</div>

// Scale in
<div className="animate-scaleIn">Scales in</div>
```

### Custom Animation Example

```tsx
<div className="transition-all duration-300 hover:scale-105">
  Hover to scale
</div>
```

---

## 📐 Layout & Spacing

### Responsive Grid

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</div>
```

### Flexbox Layouts

```tsx
// Centered content
<div className="flex items-center justify-center min-h-screen">
  Centered content
</div>

// Space between items
<div className="flex justify-between items-center">
  <div>Left</div>
  <div>Right</div>
</div>
```

### Custom Spacing

```tsx
<div className="space-y-4">  {/* 1rem vertical spacing */}
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<div className="space-x-6">  {/* 1.5rem horizontal spacing */}
  <span>Item 1</span>
  <span>Item 2</span>
</div>
```

---

## 🔧 Using Design Tokens in TypeScript

Import and use theme constants for type-safe styling:

```typescript
import { brandColors, certopusColors, spacing } from "@/lib/theme";

// In your component
const styles = {
  backgroundColor: brandColors.primary.DEFAULT,
  color: brandColors.secondary.light,
  padding: spacing.lg,
  borderColor: certopusColors.teal,
};

<div style={styles}>Styled with theme tokens</div>;
```

---

## 🧰 Common Component Patterns

### Hero Section

```tsx
<section className="bg-gradient-brand py-20 text-white">
  <div className="container-custom">
    <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6">
      Welcome to Certopus
    </h1>
    <p className="text-xl md:text-2xl mb-8">Digital credentials made easy</p>
    <button className="btn-secondary">Get Started</button>
  </div>
</section>
```

### Feature Card

```tsx
<div className="card-elevated hover:shadow-soft-lg transition-all duration-300">
  <div className="w-12 h-12 bg-brand-secondary rounded-full flex items-center justify-center mb-4">
    <Icon className="text-white" />
  </div>
  <h3 className="text-2xl font-playfair font-bold mb-3">Feature Title</h3>
  <p className="text-muted-foreground">Feature description goes here</p>
</div>
```

### Call-to-Action Section

```tsx
<section className="bg-brand-primary py-16">
  <div className="container-custom text-center">
    <h2 className="text-4xl font-playfair font-bold text-white mb-6">
      Ready to Get Started?
    </h2>
    <p className="text-xl text-white/90 mb-8">
      Join thousands of organizations using Certopus
    </p>
    <button className="btn-secondary">Start Free Trial</button>
  </div>
</section>
```

### Navigation Bar

```tsx
<nav className="bg-background border-b border-border sticky top-0 z-50">
  <div className="container-custom">
    <div className="flex items-center justify-between h-16">
      <div className="flex items-center gap-8">
        <Logo />
        <div className="hidden md:flex gap-6">
          <a
            href="#"
            className="text-foreground hover:text-brand-secondary transition-colors"
          >
            Features
          </a>
          <a
            href="#"
            className="text-foreground hover:text-brand-secondary transition-colors"
          >
            Pricing
          </a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="btn-outline-primary">Sign In</button>
        <button className="btn-secondary">Get Started</button>
      </div>
    </div>
  </div>
</nav>
```

---

## 📱 Responsive Design

### Breakpoint Usage

```tsx
// Mobile first approach
<div className="
  text-sm          // Mobile (default)
  md:text-base     // Tablet (768px+)
  lg:text-lg       // Desktop (1024px+)
  xl:text-xl       // Large desktop (1280px+)
">
  Responsive text
</div>

// Grid columns
<div className="
  grid
  grid-cols-1      // Mobile: 1 column
  sm:grid-cols-2   // Small: 2 columns
  md:grid-cols-3   // Medium: 3 columns
  lg:grid-cols-4   // Large: 4 columns
  gap-6
">
  {/* Grid items */}
</div>
```

### Show/Hide on Different Screens

```tsx
// Show only on mobile
<div className="block md:hidden">Mobile only</div>

// Hide on mobile, show on desktop
<div className="hidden md:block">Desktop only</div>

// Show on tablet and up, hide on mobile
<div className="hidden sm:block">Tablet and desktop</div>
```

---

## 🎯 Migration Strategy

### Phase 1: Configuration Setup ✅

- Updated `tailwind.config.js` with brand colors
- Updated `globals.css` with CSS variables
- Created `lib/fonts.ts` and `lib/theme.ts`

### Phase 2: Component Library (Next Steps)

Create reusable components in `components/ui/`:

1. **Button Component**

```tsx
// components/ui/button.tsx
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-primary" | "outline-secondary";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const baseClasses = "font-semibold rounded-full transition-all duration-300";

  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    "outline-primary": "btn-outline-primary",
    "outline-secondary": "btn-outline-secondary",
  };

  const sizeClasses = {
    sm: "py-2 px-6 text-sm",
    md: "py-3 px-8 text-base",
    lg: "py-4 px-10 text-lg",
  };

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
```

2. **Card Component**

```tsx
// components/ui/card.tsx
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "glass";
}

export function Card({ variant = "elevated", className, ...props }: CardProps) {
  const variantClasses = {
    elevated: "card-elevated",
    glass: "card-glass",
  };

  return <div className={cn(variantClasses[variant], className)} {...props} />;
}
```

### Phase 3: Migrate Existing Components

Replace hardcoded colors and styles with Tailwind classes:

**Before:**

```tsx
<button
  style={{ backgroundColor: "#ff6e30", color: "#fff", padding: "12px 32px" }}
>
  Click Me
</button>
```

**After:**

```tsx
<button className="btn-secondary">Click Me</button>
```

### Phase 4: Remove Old SASS Files

Once migration is complete, remove unused SASS files from `assets/scss/`.

---

## 🔍 Testing & Validation

### Visual Regression Checklist

- [ ] All buttons render correctly with new colors
- [ ] Cards display proper shadows and hover effects
- [ ] Typography scales properly across breakpoints
- [ ] Dark mode works correctly
- [ ] Gradients display smoothly
- [ ] Animations perform well
- [ ] Footer layout is responsive

### Component Testing Template

```tsx
// Example test for Button component
import { Button } from "@/components/ui/button";

export default function TestPage() {
  return (
    <div className="container-custom py-20 space-y-8">
      <section>
        <h2 className="text-3xl font-bold mb-4">Buttons</h2>
        <div className="flex gap-4 flex-wrap">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline-primary">Outline Primary</Button>
          <Button variant="outline-secondary">Outline Secondary</Button>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="elevated">
            <h3 className="text-xl font-bold mb-2">Elevated Card</h3>
            <p>This is an elevated card with shadow effect.</p>
          </Card>
          <Card variant="glass">
            <h3 className="text-xl font-bold mb-2">Glass Card</h3>
            <p>This is a glass card with backdrop blur.</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
```

---

## 🐛 Troubleshooting

### Colors Not Showing

1. Ensure `globals.css` is imported in `_app.js`
2. Check that Tailwind is processing your files (verify `content` in config)
3. Clear Next.js cache: `rm -rf .next`

### Fonts Not Loading

1. Verify font variables are added to root element
2. Check `lib/fonts.ts` exports are correct
3. Ensure Google Fonts URL is accessible

### Styles Not Applying

1. Check CSS layer order (`@layer base`, `@layer components`, `@layer utilities`)
2. Use `!important` sparingly with `!` prefix: `className="!bg-brand-primary"`
3. Verify class names don't have typos

### Dark Mode Not Working

1. Add `dark` class to html/body element
2. Check CSS variables are defined in `.dark` selector
3. Use `dark:` prefix for dark mode utilities: `dark:bg-gray-900`

---

## 📚 Additional Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Next.js Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Tailwind CSS Best Practices](https://tailwindcss.com/docs/reusing-styles)

---

## 🎓 Best Practices

1. **Use Semantic Classes**: Prefer `bg-brand-primary` over `bg-[#011E53]`
2. **Component Composition**: Build reusable components with consistent styling
3. **Responsive First**: Always think mobile-first, then scale up
4. **Performance**: Use `dark:` and responsive prefixes efficiently
5. **Consistency**: Stick to the design tokens defined in `lib/theme.ts`
6. **Accessibility**: Ensure sufficient color contrast (WCAG AA minimum)
7. **Documentation**: Comment complex utility combinations

---

## 📋 Quick Reference

### Most Common Classes

```tsx
// Colors
bg-brand-primary, bg-brand-secondary
text-brand-primary, text-brand-secondary
border-brand-primary, border-brand-secondary

// Typography
font-inter, font-playfair
text-sm, text-base, text-lg, text-xl, text-2xl

// Spacing
p-4, p-6, p-8 (padding)
m-4, m-6, m-8 (margin)
gap-4, gap-6, gap-8 (flex/grid gap)

// Layout
flex, grid
items-center, justify-center
container, container-custom

// Effects
shadow-soft, shadow-soft-lg
rounded-lg, rounded-2xl, rounded-full
transition-all duration-300

// Components
btn-primary, btn-secondary
card-elevated, card-glass
heading-gradient-brand
```

---

**Last Updated**: October 30, 2025  
**Version**: 1.0.0  
**Maintained by**: Certopus Development Team
