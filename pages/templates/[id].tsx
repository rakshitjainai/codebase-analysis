import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Download,
  Edit,
  Palette,
  Layout,
  Share2,
  Award,
  Clock,
  Users,
  CheckCircle,
  ChevronRight,
  Info,
  Star,
  Eye,
  Heart,
  ArrowRight,
  Zap,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Globe,
  FileText,
  Settings,
  Lightbulb,
  BadgeCheck,
  Rocket,
  MousePointer,
} from "lucide-react";
import { useRouter } from "next/router";
import { Playfair_Display, Inter } from "next/font/google";
import Link from "next/link";
import HeaderLanding from "@/components/header/landing/HeaderLanding";
import FooterSeven from "@/components/footer/FooterSeven";
import CopyRightFive from "@/components/footer/CopyRightFive";
import { createClient } from "@supabase/supabase-js";
import { motion } from "framer-motion";
import { GetStaticProps, GetStaticPaths } from "next";
import React from "react";
import TryFree from "@/components/badgesLanding/TryFree";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Initialize Supabase client for server-side operations
const initServerSupabase = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  return createClient(supabaseUrl, supabaseAnonKey);
};

// Initialize Supabase client for client-side operations
const initClientSupabase = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  return createClient(supabaseUrl, supabaseAnonKey);
};

// Enhanced benefits data with better SEO and lead generation focus
const defaultBenefitsData = [
  {
    title: "Professional Design",
    description: "Award-winning layouts trusted by 50,000+ organizations worldwide",
    iconName: "Award",
    metric: "99.9%",
    metricLabel: "satisfaction"
  },
  {
    title: "Lightning Fast Setup",
    description: "Deploy and customize in under 60 seconds with our intuitive editor",
    iconName: "Zap",
    metric: "< 1 min",
    metricLabel: "setup time"
  },
  {
    title: "Scale Infinitely",
    description: "Issue unlimited certificates to thousands of recipients effortlessly",
    iconName: "TrendingUp",
    metric: "Unlimited",
    metricLabel: "recipients"
  },
  {
    title: "Blockchain Verified",
    description: "Tamper-proof certificates with global verification standards",
    iconName: "Shield",
    metric: "100%",
    metricLabel: "secure"
  },
];

// Enhanced features with SEO-friendly descriptions
const defaultFeatures = [
  "✨ Drag-and-drop visual editor with real-time preview",
  "🎨 Unlimited customization options for colors, fonts, and layouts",
  "📱 Mobile-responsive design that looks perfect on all devices",
  "🔐 Military-grade security with blockchain verification",
  "🌍 Global compliance with international credential standards",
  "📈 Built-in analytics to track engagement and performance",
  "🚀 One-click bulk issuance for large organizations",
  "💼 White-label solutions for enterprise customers",
];

// Trust indicators for lead generation
const trustIndicators = [
  { label: "Templates Downloaded", value: "500K+", icon: Download },
  { label: "Organizations Trust Us", value: "50K+", icon: Users },
  { label: "Countries Worldwide", value: "180+", icon: Globe },
  { label: "Customer Satisfaction", value: "99.9%", icon: Star },
];

// Value propositions for different user segments
const valuePropositions = {
  educator: {
    title: "Perfect for Educators",
    description: "Create professional certificates for courses, workshops, and academic achievements",
    benefits: ["Student engagement", "Institutional credibility", "Time savings"]
  },
  business: {
    title: "Ideal for Businesses",
    description: "Issue employee certifications, training completions, and professional credentials",
    benefits: ["Brand consistency", "Compliance tracking", "Cost efficiency"]
  },
  organization: {
    title: "Built for Organizations",
    description: "Scale certificate programs across departments and global teams",
    benefits: ["Enterprise security", "Bulk operations", "Custom branding"]
  }
};

// Testimonials for social proof - Real testimonials from Certopus website
const testimonials = [
  {
    name: "Yan Kugel",
    role: "Director",
    company: "Qualistery",
    avatar: "/images/stories/yan.png",
    quote: "As an education provider for the pharmaceutical industry, we need to issue high-quality and traceable certificates. Certopus allows us to do it easily and efficiently.",
    rating: 5
  },
  {
    name: "George Morris",
    role: "Founder",
    company: "Platform Limited",
    avatar: "/images/landing/george.png",
    quote: "I found Certopus while searching for digital certificate services and have been very impressed with it, especially with the support. It's great to see that there are more features coming soon.",
    rating: 5
  },
  {
    name: "Abhinav Kapadia",
    role: "CFO",
    company: "PDEU",
    avatar: "/images/landing/abhinav.webp",
    quote: "We were actively looking for a digital credentialing solution and Certopus met all of our requirements. We reduced our costs by over 90% and increased student engagement by over 50%.",
    rating: 5
  },
  {
    name: "Andrew Pepper",
    role: "Director",
    company: "ACCRI",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Our experience using Certopus has been incredibly positive. Its ease of use and navigation, ability to generate creatively designed certificates, and impeccable automation functionality are all 10/10.",
    rating: 5
  },
  {
    name: "Keith Graves",
    role: "Owner",
    company: "Graves and Associates LLC",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "I've been searching for an app like Certopus for years. As a teacher with thousands of students, I was paying someone to create individual certificates each week. Now I can just input excel file and I'm done.",
    rating: 5
  },
  {
    name: "Adrian Reed",
    role: "Consultant",
    company: "Blackmetric Business Solutions",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    quote: "I've been blown away by Certopus after testing it for a couple of days. It's easy to use and has a range of great templates. The LinkedIn integration is great for promotions.",
    rating: 5
  }
];

// FAQ data for SEO and lead generation
const faqData = [
  {
    question: "How quickly can I create a certificate with this template?",
    answer: "You can create and customize a professional certificate in under 60 seconds using our intuitive drag-and-drop editor. Simply upload your logo, add recipient information, and generate your certificate."
  },
  {
    question: "Are the certificates blockchain verified?",
    answer: "Yes, all certificates created with Certopus are blockchain verified, ensuring they are tamper-proof and globally verifiable. Recipients can instantly verify their credentials anywhere in the world."
  },
  {
    question: "Can I customize the colors and fonts?",
    answer: "Absolutely! Our templates are fully customizable. You can change colors, fonts, layouts, add your logo, and modify any design elements to match your brand identity."
  },
  {
    question: "Is there a limit to how many certificates I can issue?",
    answer: "No, there's no limit. You can issue unlimited certificates to thousands of recipients. Our bulk issuance feature makes it easy to generate certificates for large groups."
  },
  {
    question: "Do the certificates work on mobile devices?",
    answer: "Yes, all our certificate templates are mobile-responsive and look perfect on phones, tablets, and desktop computers. Recipients can easily view and share their certificates from any device."
  }
];

export default function TemplatePage({ 
  template, 
  similarTemplates,
  error
}: { 
  template: any; 
  similarTemplates: any[];
  error: string | null;
}) {
  const router = useRouter();
  const { id } = router.query;
  
  const [viewTracked, setViewTracked] = useState(false);
  
  // Map icon names to actual icon components
  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Award: Award,
      Clock: Clock,
      Users: Users,
      CheckCircle: CheckCircle,
      Zap: Zap,
      Shield: Shield,
      TrendingUp: TrendingUp,
      Star: Star,
      Globe: Globe,
      Download: Download,
      Target: Target,
      Rocket: Rocket,
      BadgeCheck: BadgeCheck,
      Sparkles: Sparkles,
    };
    return iconMap[iconName] || Award; // Default to Award if not found
  };

  // Process benefits to include actual icon components
  const benefitsWithIcons = template?.benefits?.map((benefit: any) => ({
    ...benefit,
    icon: getIconComponent(benefit.iconName)
  }));
  
  // FAQ Schema for rich results
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  
  // Track view on client side after hydration
  if (!viewTracked && typeof window !== 'undefined' && id && template) {
    // Use a small delay to avoid blocking the main thread during initial render
    setTimeout(async () => {
      try {
        const supabase = initClientSupabase();
        await supabase.rpc('increment_template_views', { template_id: id });
        setViewTracked(true);
      } catch (error) {
        console.error("Error tracking view:", error);
      }
    }, 1000);
  }
  
  // Function to track template download
  const handleDownload = async () => {
    try {
      // Call the RPC to increment download count
      const supabase = initClientSupabase();
      await supabase.rpc('increment_template_downloads', { template_id: id });
      
      // Open download link or trigger download functionality
      if (template?.image) {
        const link = document.createElement('a');
        link.href = template.image;
        link.download = `${template.title.toLowerCase().replace(/\s+/g, '-')}-template.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error("Error tracking download:", error);
    }
  };

  // Handle fallback state if static props are being regenerated
  if (router.isFallback) {
    return (
      <div className="min-h-screen bg-white">
        <Head>
          <title>Loading Template... | Certopus</title>
          <meta name="robots" content="noindex,follow" />
        </Head>
        <HeaderLanding showLoginButton={true} />
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="h-12 w-12 border-4 border-gray-300 border-t-gray-800 rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-gray-500">Loading template...</p>
        </div>
      </div>
    );
  }
  
  // If there was an error fetching the template
  if (error || !template) {
    return (
      <div className="min-h-screen bg-white">
        <Head>
          <title>Template Not Found | Certopus</title>
          <meta name="robots" content="noindex,follow" />
        </Head>
        <HeaderLanding showLoginButton={true} />
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-xl font-medium text-gray-900 mb-2">Template not found</h1>
          <p className="text-gray-600 mb-6">{error || "The requested template could not be loaded."}</p>
          <Button onClick={() => router.push('/templates')}>
            Browse All Templates
          </Button>
        </div>
      </div>
    );
  }

  // Enhanced SEO meta tags with better descriptions for SRP optimization
  const pageTitle = `${template.title} - Professional Certificate Template | Certopus`;
  const pageDescription = `Create stunning ${template.category?.toLowerCase()} certificates with our ${template.style?.toLowerCase()} template. Trusted by 50,000+ organizations worldwide. Get started in under 60 seconds.`;
  const pageImage = template.image || 'https://certopus.com/images/og-image.jpg';
  const pageUrl = `https://certopus.com/templates/${id}`;
  
  // Additional structured data for Google SRP optimization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Certopus",
    "url": "https://certopus.com",
    "logo": "https://certopus.com/images/logo/certopus_logo.svg",
    "description": "Leading digital credential platform trusted by 50,000+ organizations worldwide",
    "foundingDate": "2020",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-800-CERTOPUS",
      "contactType": "customer service",
      "email": "support@certopus.com"
    },
    "sameAs": [
      "https://www.linkedin.com/company/certopus",
      "https://twitter.com/certopus",
      "https://www.facebook.com/certopus"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://certopus.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Templates",
        "item": "https://certopus.com/templates"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": template.title,
        "item": pageUrl
      }
    ]
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": {
      "@type": "Product",
      "name": template.title,
      "image": template.image
    },
    "author": {
      "@type": "Organization",
      "name": "Certopus Editorial Team"
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "4.9",
      "bestRating": "5"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Certopus"
    }
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to use ${template.title} certificate template`,
    "description": `Step-by-step guide to customize and use the ${template.title} certificate template`,
    "image": template.image,
    "totalTime": "PT5M",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "USD",
      "value": "0"
    },
    "step": [
      {
        "@type": "HowToStep",
        "name": "Choose Template",
        "text": "Select the template that matches your needs",
        "image": template.image
      },
      {
        "@type": "HowToStep",
        "name": "Customize Design",
        "text": "Add your logo, change colors, and personalize the content",
        "image": template.image
      },
      {
        "@type": "HowToStep",
        "name": "Add Recipients",
        "text": "Upload recipient data via CSV or add manually",
        "image": template.image
      },
      {
        "@type": "HowToStep",
        "name": "Generate & Send",
        "text": "Generate certificates and send them to recipients automatically",
        "image": template.image
      }
    ]
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-white ${inter.className}`}>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`certificate template, ${template.category}, ${template.style}, professional certificates, digital credentials, ${template.format} template, certificate maker, digital certificate, verifiable credentials`} />
        
        {/* Additional SEO meta tags for Google SRP */}
        <meta name="author" content="Certopus" />
        <meta name="publisher" content="Certopus" />
        <meta name="application-name" content="Certopus" />
        <meta name="generator" content="Certopus Certificate Platform" />
        <meta name="subject" content="Professional Certificate Templates" />
        <meta name="classification" content="Digital Credentials" />
        <meta name="category" content="Education Technology" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="Certopus" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />
        <meta name="twitter:site" content="@certopus" />
        <meta name="twitter:creator" content="@certopus" />
        
        {/* Additional meta tags for mobile and PWA */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#005AC5" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Canonical and alternate URLs */}
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" type="application/rss+xml" title="Certopus Blog" href="https://certopus.com/blog/feed" />
        
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        
        {/* Structured data schemas */}
        {/* Enhanced structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              "name": template.title,
              "image": template.image,
              "description": pageDescription,
              "brand": {
                "@type": "Brand",
                "name": "Certopus",
                "logo": "https://certopus.com/images/logo/certopus_logo.svg"
              },
              "offers": {
                "@type": "Offer",
                "url": pageUrl,
                "priceCurrency": "USD",
                "price": template.premium ? "19.99" : "0",
                "availability": "https://schema.org/InStock",
                "priceValidUntil": "2025-12-31"
              },
              "category": template.category,
              "audience": {
                "@type": "Audience",
                "audienceType": "professionals, educators, organizations"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "1250"
              }
            })
          }}
        />
        
        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema)
          }}
        />
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        
        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema)
          }}
        />
        
        {/* Review Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(reviewSchema)
          }}
        />
        
        {/* How-To Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(howToSchema)
          }}
        />
      </Head>
      
      <HeaderLanding showLoginButton={true} />
      
      {/* Breadcrumbs for SEO */}
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-4">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700">
                Home
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <Link href="/templates" className="ml-1 text-sm text-gray-500 hover:text-gray-700">
                  Templates
                </Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="ml-1 text-sm font-medium text-gray-700 md:ml-2 truncate max-w-[200px]">
                  {template.title}
                </span>
              </div>
            </li>
          </ol>
        </nav>
      </div>

      <div className="container mx-auto px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header Section with Trust Indicators */}
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full">
                <BadgeCheck className="w-3 h-3 mr-1" />
                Verified Template
              </span>
              <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-green-50 text-green-700 rounded-full">
                <Star className="w-3 h-3 mr-1" />
                4.9/5 Rating
              </span>
              <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-purple-50 text-purple-700 rounded-full">
                <Eye className="w-3 h-3 mr-1" />
                {template.views?.toLocaleString()}+ Views
              </span>
            </div>
            
            <h1 className={`${playfairDisplay.className} text-4xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight`}>
              {template.title}
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
              Create stunning, professional certificates in minutes. Trusted by Fortune 500 companies and leading educational institutions worldwide.
            </p>
            
           
          </motion.div>

          {/* Enhanced Template Preview with Interactive Elements */}
          <motion.div 
            className="mb-24 relative group max-w-5xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white to-gray-50">
              {/* Template Image */}
              <div className="aspect-w-16 aspect-h-10 bg-gradient-to-br from-gray-100 to-gray-200">
                <Image
                  src={template.image || "/placeholder.svg"}
                  alt={`${template.title} - Professional Certificate Template`}
                  width={1200}
                  height={800}
                  className="w-full h-full object-contain p-8"
                  priority
                  unoptimized
                />
              </div>
              
              {/* Premium Badge */}
              {template.premium && (
                <div className="absolute top-6 left-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                  <Star className="w-4 h-4 inline mr-1" />
                  Premium Template
                </div>
              )}
              
              {/* Interactive Action Bar */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Eye className="w-4 h-4 mr-1" />
                      {template.views?.toLocaleString()} views
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Download className="w-4 h-4 mr-1" />
                      {template.downloads?.toLocaleString()} downloads
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: template.title,
                            text: pageDescription,
                            url: window.location.href,
                          });
                        } else {
                          navigator.clipboard.writeText(window.location.href);
                        }
                      }}
                      className="rounded-full"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    
                    <Button
                      onClick={() => window.open(`https://app.certopus.com/editor/certificate/${template.id}`, "_blank")}
                      className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Template
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>



          {/* Enhanced Features Section with Metrics */}
          <motion.div 
            className="mb-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose This Template?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Built with industry best practices and trusted by leading organizations worldwide
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefitsWithIcons.map((benefit: any, index: number) => (
                <motion.div
                  key={benefit.title}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                      {React.createElement(benefit.icon, { 
                        className: "h-6 w-6 text-blue-600 group-hover:text-purple-600 transition-colors" 
                      })}
                    </div>
                    {benefit.metric && (
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{benefit.metric}</div>
                        <div className="text-xs text-gray-500">{benefit.metricLabel}</div>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced Details Grid with Value Propositions */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Value Propositions */}
              <div className="lg:col-span-2">
                <motion.div
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 h-full"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Target className="mr-3 h-6 w-6 text-blue-600" />
                    Perfect for Your Industry
                  </h3>
                  
                  <div className="space-y-6">
                    {Object.entries(valuePropositions).map(([key, value]) => (
                      <div key={key} className="bg-white rounded-xl p-6 shadow-sm">
                        <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                        <p className="text-gray-600 text-sm mb-4">{value.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {value.benefits.map((benefit, index) => (
                            <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Template Specifications */}
              <div>
                <motion.div 
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-full"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <Settings className="mr-3 h-5 w-5 text-purple-600" />
                    Template Details
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Category & Style</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Category</span>
                          <span className="text-sm font-medium text-gray-900">{template.category}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Style</span>
                          <span className="text-sm font-medium text-gray-900">{template.style}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Format</span>
                          <span className="text-sm font-medium text-gray-900">{template.format}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Typography</h4>
                      <div className="space-y-2">
                        {template.specs.fonts.map((font: string) => (
                          <div key={font} className="px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-900">
                            {font}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Color Palette</h4>
                      <div className="flex gap-2">
                        {template.specs.colors.map((color: string) => (
                          <div key={color} className="group relative">
                            <div
                              className="w-8 h-8 rounded-lg border-2 border-gray-200 shadow-sm cursor-pointer"
                              style={{ backgroundColor: color }}
                              title={color}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Specifications</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Dimensions</span>
                          <span className="font-medium text-gray-900">{template.specs.dimensions}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Format</span>
                          <span className="font-medium text-gray-900">{template.specs.format}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Features Included</h4>
                      <ul className="space-y-2 text-sm">
                        {template.features.slice(0, 4).map((feature: string, index: number) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{feature.replace(/[✨🎨📱🔐🌍📈🚀💼]/g, '').trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Testimonials Section */}
          <motion.div 
            className="mb-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Trusted by Industry Leaders
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See what our customers are saying about their experience with Certopus
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <blockquote className="text-gray-700 mb-6 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 overflow-hidden">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                      <div className="text-sm text-gray-400">{testimonial.company}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div 
            className="mb-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Everything you need to know about using this template
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {faqData.map((faq, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <details className="group">
                    <summary className="flex justify-between items-center w-full p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform" />
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">
                Still have questions? We're here to help!
              </p>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("mailto:support@certopus.com", "_blank")}
                className="rounded-full"
              >
                Contact Support
              </Button>
            </div>
          </motion.div>

          {/* Enhanced Similar Templates Section */}
          {similarTemplates.length > 0 && (
            <motion.div 
              className="mt-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  You Might Also Like
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Explore more professional certificate templates from the same category
                </p>
              </div>
              
              <div className="relative">
                <div className="flex overflow-x-auto pb-6 space-x-6 hide-scrollbar snap-x">
                  {similarTemplates.map((template, index) => (
                    <Link 
                      href={`/templates/${template.id}`} 
                      key={template.id}
                      className="group min-w-[320px] max-w-[320px] snap-start"
                    >
                      <motion.div 
                        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 * index }}
                      >
                        <div className="aspect-w-4 aspect-h-3 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                          <img 
                            src={template.image} 
                            alt={`${template.name} certificate template`}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          />
                          {template.popular && (
                            <div className="absolute top-3 right-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                              <Star className="w-3 h-3 inline mr-1" />
                              Popular
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                            {template.name}
                          </h3>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                                {template.category || "Certificate"}
                              </span>
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                {template.format}
                              </span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
                
                <div className="mt-12 text-center">
                  <Link href="/templates">
                    <Button 
                      size="lg"
                      variant="outline"
                      className="rounded-full border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
                    >
                      Explore All Templates
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
     <TryFree />
      
      <div className="max-w-7xl mx-auto px-6">
        <FooterSeven />
        <CopyRightFive />
      </div>
      
      {/* Add custom styles for hiding scrollbars but allowing scroll */}
      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

// Generate static paths for all templates
export const getStaticPaths: GetStaticPaths = async () => {
  const supabase = initServerSupabase();
  
  try {
    // Fetch IDs of all popular templates or limit to a reasonable number
    const { data, error } = await supabase
      .from('templates')
      .select('id')
      .order('is_popular', { ascending: false })
      .limit(50); // Pre-render the most important templates
    
    if (error) throw error;
    
    // Create paths from the template IDs
    const paths = data.map((template) => ({
      params: { id: template.id.toString() },
    }));
    
    return {
      paths,
      // Enable fallback to generate pages on-demand for templates not pre-rendered
      fallback: true,
    };
  } catch (error) {
    console.error("Error fetching template IDs:", error);
    return { paths: [], fallback: true };
  }
};

// Fetch template data at build time
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const supabase = initServerSupabase();
  const id = params?.id as string;
  
  try {
    // Fetch the template data
    const { data, error } = await supabase
      .from('templates')
      .select(`
        id,
        name,
        description,
        thumbnail_url,
        preview_url,
        style,
        format,
        is_popular,
        is_premium,
        download_count,
        view_count,
        categories (id, name)
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    if (!data) throw new Error("Template not found");
    
    // Process template data - using string iconNames instead of actual components
    const processedTemplate = {
      id: data.id,
      title: data.name,
      description: data.description,
      image: data.preview_url,
      thumbnail: data.thumbnail_url,
      //@ts-ignore
      category: data.categories?.name,
      //@ts-ignore
      categoryId: data.categories?.id,
      style: data.style,
      format: data.format,
      popular: data.is_popular,
      premium: data.is_premium,
      views: data.view_count || 0,
      downloads: data.download_count || 0,
      specs: {
        fonts: ["Playfair Display", "Inter"], 
        colors: ["#121212", "#FF6634", "#F5F5F7"],
        theme: data.style,
        dimensions: data.format === "Landscape" ? "1920x1080px" : data.format === "Portrait" ? "1080x1920px" : "1200x1200px",
        format: "Digital & Print-ready",
      },
      useCases: [] as string[],
      // Use string icon names that are JSON serializable
      benefits: defaultBenefitsData, 
      features: defaultFeatures,
    };
    
    // Fetch use cases (tags)
    const { data: tagData } = await supabase
      .from('template_tags')
      .select(`tags (id, name)`)
      .eq('template_id', id);
      
    if (tagData && tagData.length > 0) {
      processedTemplate.useCases = tagData
      //@ts-ignore
        .map(tag => tag.tags?.name || "")
        .filter(Boolean);
    }
    
    // Fetch similar templates
    const { data: similarData } = await supabase
      .from('templates')
      .select(`
        id,
        name,
        thumbnail_url,
        style,
        format,
        is_popular,
        categories (name)
      `)
      .eq('category_id', processedTemplate.categoryId)
      .neq('id', id)
      .limit(4);
      
    const similarTemplates = similarData 
      ? similarData.map(template => ({
          id: template.id,
          name: template.name,
          image: template.thumbnail_url,
          //@ts-ignore
          category: template.categories?.name || "",
          style: template.style,
          format: template.format,
          popular: template.is_popular
        }))
      : [];
    
    return {
      props: {
        template: processedTemplate,
        similarTemplates,
        error: null
      },
      // Revalidate the page every 24 hours or when requested
      revalidate: 86400,
    };
  } catch (err: any) {
    console.error("Error in getStaticProps:", err);
    return {
      props: {
        template: null,
        similarTemplates: [],
        error: err.message || "Failed to load template"
      },
      // Retry sooner when there's an error
      revalidate: 60,
    };
  }
};
