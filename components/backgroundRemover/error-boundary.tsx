import { Inter } from "next/font/google";
import { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SignRemove - Free Online Signature Background Remover",
  description:
    "Remove background from your signature instantly. Create professional, transparent signature images for documents and certificates. Free online tool.",
  keywords:
    "signature background remover, remove signature background, transparent signature, signature maker, online signature tool",
  openGraph: {
    title: "SignRemove - Free Online Signature Background Remover",
    description:
      "Remove background from your signature instantly. Create professional, transparent signature images for documents and certificates.",
    type: "website",
    locale: "en_US",
    url: "https://signremove.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SignRemove - Free Online Signature Background Remover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SignRemove - Free Online Signature Background Remover",
    description:
      "Remove background from your signature instantly. Create professional, transparent signature images for documents and certificates.",
    images: ["/twitter-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
