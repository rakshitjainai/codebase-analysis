/**
 * Font Configuration for Certopus
 *
 * This file configures Next.js Google Fonts optimization
 * Use these font variables in your root layout
 */

import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";

/**
 * Inter - Primary Sans-serif Font
 * Used for body text, UI elements, and general content
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

/**
 * Playfair Display - Primary Serif Font
 * Used for headings and decorative text
 */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

/**
 * Source Sans Pro - Local Font
 * Used for backwards compatibility with older components
 * Loaded from local assets folder
 */
export const sourceSansPro = localFont({
  src: [
    {
      path: "../public/fonts/source-sans-pro/SourceSansPro-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/source-sans-pro/SourceSansPro-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/source-sans-pro/SourceSansPro-Semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/source-sans-pro/SourceSansPro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-source-sans-pro",
});

/**
 * Combined font variables for easy usage
 * Add this to your root element's className
 *
 * Example:
 * <html className={fontVariables}>
 */
export const fontVariables = `${inter.variable} ${playfairDisplay.variable} ${sourceSansPro.variable}`;
