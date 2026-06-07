/**
 * Design Tokens & Theme Constants for Certopus
 * 
 * Centralized theme configuration matching Tailwind setup
 * Import and use these values for consistent theming across the application
 */

/**
 * Brand Colors - Primary Theme
 * Based on the Certopus logo (Dark Blue #011E53 and Orange #FF6E30)
 */
export const brandColors = {
  primary: {
    DEFAULT: "#011E53", // Dark Blue
    light: "#0A2E6B",
    dark: "#000F2E",
  },
  secondary: {
    DEFAULT: "#FF6E30", // Orange
    light: "#FF8352",
    dark: "#E55A1C",
  },
} as const;

/**
 * Additional Brand Colors (Non-theme)
 * Use these directly when needed, not part of the semantic theme system
 */
export const certopusColors = {
  teal: "#34585A",
  burgundy: "#AB5762",
  light: "#ffefe7",
  dark: "#072056",
} as const;

/**
 * Responsive Breakpoints
 * Matches the breakpoints defined in your SASS files
 */
export const breakpoints = {
  s: "474px",  // Small mobile
  a: "639px",  // Mobile
  m: "767px",  // Tablet portrait
  v: "870px",  // Tablet landscape
  t: "1023px", // Desktop small
  d: "1179px", // Desktop medium
  x: "1339px", // Desktop large
  w: "1419px", // Desktop extra large
} as const;

/**
 * Tailwind Breakpoints (Default)
 * For use with Tailwind utilities
 */
export const tailwindBreakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

/**
 * Spacing Scale
 * Common spacing values used throughout the app
 */
export const spacing = {
  xs: "0.5rem",   // 8px
  sm: "1rem",     // 16px
  md: "1.5rem",   // 24px
  lg: "2rem",     // 32px
  xl: "3rem",     // 48px
  "2xl": "4rem",  // 64px
  "3xl": "6rem",  // 96px
  "4xl": "8rem",  // 128px
} as const;

/**
 * Border Radius Values
 */
export const borderRadius = {
  none: "0",
  sm: "0.125rem",    // 2px
  DEFAULT: "0.25rem", // 4px
  md: "0.375rem",    // 6px
  lg: "0.5rem",      // 8px
  xl: "0.75rem",     // 12px
  "2xl": "1rem",     // 16px
  "3xl": "1.5rem",   // 24px
  full: "9999px",
} as const;

/**
 * Font Families
 */
export const fontFamilies = {
  sans: "var(--font-inter), Inter, system-ui, -apple-system, sans-serif",
  serif: "var(--font-playfair), Playfair Display, Georgia, serif",
  playfair: "var(--font-playfair), Playfair Display, serif",
  inter: "var(--font-inter), Inter, sans-serif",
} as const;

/**
 * Signature Fonts (For Certificates)
 */
export const signatureFonts = {
  greatVibes: "Great Vibes, cursive",
  pinyon: "Pinyon Script, cursive",
  tangerine: "Tangerine, cursive",
  pacifico: "Pacifico, cursive",
  satisfy: "Satisfy, cursive",
  dancing: "Dancing Script, cursive",
  herr: "Herr Von Muellerhoff, cursive",
} as const;

/**
 * Typography Scale
 */
export const typography = {
  xs: { size: "0.75rem", lineHeight: "1rem" },       // 12px
  sm: { size: "0.875rem", lineHeight: "1.25rem" },   // 14px
  base: { size: "1rem", lineHeight: "1.5rem" },      // 16px
  lg: { size: "1.125rem", lineHeight: "1.75rem" },   // 18px
  xl: { size: "1.25rem", lineHeight: "1.75rem" },    // 20px
  "2xl": { size: "1.5rem", lineHeight: "2rem" },     // 24px
  "3xl": { size: "1.875rem", lineHeight: "2.25rem" }, // 30px
  "4xl": { size: "2.25rem", lineHeight: "2.5rem" },  // 36px
  "5xl": { size: "3rem", lineHeight: "1" },          // 48px
  "6xl": { size: "3.75rem", lineHeight: "1" },       // 60px
  "7xl": { size: "4.5rem", lineHeight: "1" },        // 72px
  "8xl": { size: "6rem", lineHeight: "1" },          // 96px
  "9xl": { size: "8rem", lineHeight: "1" },          // 128px
} as const;

/**
 * Shadow Presets
 */
export const shadows = {
  soft: "0 2px 15px rgba(0, 0, 0, 0.08)",
  softLg: "0 4px 30px rgba(0, 0, 0, 0.12)",
  brandGlow: "0 0 20px rgba(255, 110, 48, 0.3)",
  primaryGlow: "0 0 20px rgba(1, 30, 83, 0.3)",
} as const;

/**
 * Z-Index Scale
 * Consistent layering throughout the application
 */
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 15,
  fixed: 20,
  modalBackdrop: 60,
  modal: 70,
  popover: 80,
  tooltip: 90,
  notification: 100,
} as const;

/**
 * Animation Durations (in milliseconds)
 */
export const animationDurations = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

/**
 * Transition Timing Functions
 */
export const transitions = {
  default: "cubic-bezier(0.4, 0, 0.2, 1)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

/**
 * Type exports for better TypeScript support
 */
export type BrandColor = keyof typeof brandColors;
export type CertopusColor = keyof typeof certopusColors;
export type Breakpoint = keyof typeof breakpoints;
export type Spacing = keyof typeof spacing;
export type BorderRadius = keyof typeof borderRadius;
export type FontFamily = keyof typeof fontFamilies;
export type SignatureFont = keyof typeof signatureFonts;
export type Typography = keyof typeof typography;
export type Shadow = keyof typeof shadows;
export type ZIndex = keyof typeof zIndex;
