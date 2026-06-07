import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});
const sourceSansPro = localFont({
  src: [
    {
      path: "../public/fonts/source-sans-pro/SourceSansPro-Black.ttf",
      weight: "400",
      style: "normal",
    },
    {
      // path: "@/public/fonts/source-sans-pro/SourceSansPro-Bold.ttf",
      path: "../public/fonts/source-sans-pro/SourceSansPro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-source-sans-pro",
});

export const metadata: Metadata = {
  title: "Online Signature Generator | Create Digital Signatures",
  description:
    "Create professional digital signatures online. Customize fonts, colors, and styles. Download your signature with transparent background instantly.",
  keywords:
    "signature generator, digital signature, online signature maker, signature creator",
  openGraph: {
    title: "Online Signature Generator | Create Digital Signatures",
    description:
      "Create professional digital signatures online. Customize fonts, colors, and styles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} ${sourceSansPro.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
