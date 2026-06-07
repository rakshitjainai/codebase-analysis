/**
 * Shared data for use-case pages.
 * All testimonials, customer stories, and stats reference REAL customers.
 * This file is the single source of truth — every use-case page imports from here.
 */

// Import all use cases from individual files
import { airlinesaviation } from "./use-cases/airlines-aviation";
import { bfsi } from "./use-cases/bfsi";
import { coachingedtech } from "./use-cases/coaching-edtech";
import { constructioninfrastructure } from "./use-cases/construction-infrastructure";
import { corporatelearningdevelopment } from "./use-cases/corporate-learning-development";
import { governmentngos } from "./use-cases/government-ngos";
import { safetyemergency } from "./use-cases/safety-emergency";
import { universities } from "./use-cases/universities";

// ─── Real Testimonials ───────────────────────────────────────────────────────

export interface Testimonial {
  quote: string;
  name: string;
  title?: string;
  role?: string;
  organization?: string;
  company?: string;
  avatar?: string;
  image?: string;
  logo?: string;
  metric?: { value: string; label: string };
}

export const testimonials: Record<string, Testimonial> = {
  yanKugel: {
    quote:
      "As an education provider for the pharmaceutical industry, we need to issue high-quality and traceable certificates. Certopus allows us to do it easily and efficiently.",
    name: "Yan Kugel",
    title: "Director",
    organization: "Qualistery",
    logo: "/images/landing/qualistery.svg",
    metric: { value: "8,700+", label: "Credentials issued" },
  },
  georgeMorris: {
    quote:
      "Certopus has saved our training company time and money by streamlining the administration and issuing of student certificates. The interface is very user friendly and the service support is excellent.",
    name: "George Morris",
    title: "Founder",
    organization: "Platform Training",
    avatar: "/images/landing/george.png",
    logo: "/images/landing/platform.svg",
    metric: { value: "10/10", label: "Ease of use rating" },
  },
  abhinavKapadia: {
    quote:
      "We were actively looking for a digital credentialing solution and Certopus met all of our requirements. We reduced our costs by over 90% and increased student engagement by over 50% than our traditional certificates.",
    name: "Abhinav Kapadia",
    title: "CFO",
    organization: "PDEU",
    avatar: "/images/landing/abhinav.webp",
    logo: "/images/landing/pdeu.png",
    metric: { value: "90%", label: "Cost reduction" },
  },
  andrewPepper: {
    quote:
      "Our experience using Certopus has been incredibly positive. Three aspects that particularly stand out — 10/10: its ease of use, its ability to generate creatively designed certificates, and its impeccable automation functionality.",
    name: "Andrew Pepper",
    title: "Director",
    organization: "ACRI",
    logo: "/images/landing/accri.png",
    metric: { value: "10/10", label: "Overall experience" },
  },
  bharathiNaidu: {
    quote:
      "Certopus helped us digitize our entire credential workflow. The verification portal has been invaluable for our alumni and placement cells — employers can verify student credentials instantly.",
    name: "Bharathi Naidu Kakilate",
    title: "Director, Innovation Centre",
    organization: "GITAM University",
    metric: { value: "4,200+", label: "Credentials issued" },
  },
};

/** Get testimonials by key. Pass keys to select specific ones. */
export function getTestimonials(...keys: (keyof typeof testimonials)[]): Testimonial[] {
  if (keys.length === 0) return Object.values(testimonials);
  return keys.map((k) => testimonials[k]);
}

// University-focused testimonials (PDEU, GITAM, ACRI are academic)
export const universityTestimonials: Testimonial[] = [
  testimonials.abhinavKapadia,
  testimonials.bharathiNaidu,
  testimonials.andrewPepper,
];

// Corporate/Training-focused testimonials
export const corporateTestimonials: Testimonial[] = [
  testimonials.yanKugel,
  testimonials.georgeMorris,
  testimonials.andrewPepper,
];

// ─── Customer Story Spotlights ───────────────────────────────────────────────

export interface CustomerSpotlightData {
  organization: string;
  logo?: string;
  industry: string;
  challenge: string;
  solution: string;
  quote: string;
  quoteName: string;
  quoteTitle: string;
  stats: { value: string; label: string }[];
  storyLink?: string;
}

export const customerSpotlights: Record<string, CustomerSpotlightData> = {
  gitam: {
    organization: "GITAM University",
    industry: "Higher Education",
    challenge:
      "GITAM needed to digitize credential issuance across multiple campuses and programs while maintaining verification standards for their placement cell.",
    solution:
      "Certopus provided a centralized credential platform with branded templates, bulk issuance, and an instant verification portal used by employers during campus placements.",
    quote:
      "Certopus helped us digitize our entire credential workflow. The verification portal has been invaluable for our alumni and placement cells.",
    quoteName: "Bharathi Naidu Kakilate",
    quoteTitle: "Director, Innovation Centre — GITAM University",
    stats: [
      { value: "4,200+", label: "Credentials issued" },
      { value: "1,300+", label: "LinkedIn shares" },
      { value: "12K+", label: "Verification page visits" },
    ],
    storyLink: "/customers/gitam-university",
  },
  qualistery: {
    organization: "Qualistery",
    industry: "Professional Training",
    challenge:
      "As a pharmaceutical education provider, Qualistery needed high-quality, traceable certificates that met industry compliance standards.",
    solution:
      "Certopus enabled efficient certificate creation with verification infrastructure, allowing Qualistery to issue thousands of credentials while maintaining traceability.",
    quote:
      "Certopus allows us to issue high-quality and traceable certificates easily and efficiently.",
    quoteName: "Yan Kugel",
    quoteTitle: "Director — Qualistery",
    stats: [
      { value: "8,700+", label: "Credentials issued" },
      { value: "4,200+", label: "LinkedIn shares" },
      { value: "21.6K+", label: "Verification page visits" },
    ],
    storyLink: "/customers/qualistery",
  },
  youngProfessionals: {
    organization: "Young Professionals",
    industry: "Professional Development",
    challenge:
      "Young Professionals needed a scalable credentialing solution to handle thousands of certificates across their programs while tracking engagement metrics.",
    solution:
      "Certopus provided bulk issuance, branded templates, and analytics that showed significant LinkedIn sharing and traffic to verification pages.",
    quote:
      "The sharing analytics have been eye-opening. We can see exactly how our credentials drive engagement and visibility for our programs.",
    quoteName: "Young Professionals Team",
    quoteTitle: "Young Professionals UK",
    stats: [
      { value: "29,900+", label: "Credentials issued" },
      { value: "18,800+", label: "LinkedIn shares" },
      { value: "107K+", label: "Verification page visits" },
    ],
    storyLink: "/customers/young-professionals",
  },
  pdeu: {
    organization: "PDEU",
    industry: "Higher Education",
    challenge:
      "PDEU was spending significant time and budget on traditional paper certificates with no way to verify authenticity digitally.",
    solution:
      "Certopus replaced the entire paper workflow with digital credentials, cutting costs by over 90% and boosting student engagement by 50%.",
    quote:
      "We reduced our costs by over 90% and increased student engagement by over 50% than our traditional certificates.",
    quoteName: "Abhinav Kapadia",
    quoteTitle: "CFO — PDEU",
    stats: [
      { value: "90%", label: "Cost reduction" },
      { value: "50%+", label: "Engagement increase" },
      { value: "Instant", label: "Verification" },
    ],
    storyLink: "/customers",
  },
};

// ─── Platform Stats ──────────────────────────────────────────────────────────

export const platformStats = {
  organisations: 3900,
  countries: 160,
  credentialsIssued: "500K+",
};

// ─── Page section type for scalable page builder ─────────────────────────────

export type UseCasePageConfig = {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  hero: {
    eyebrow: string;
    headline: string;
    highlightWords?: string[];
    description: string;
    primaryCta: string;
    primaryCtaLink?: string;
    secondaryCta?: string;
    secondaryCtaLink?: string;
  };
};

// ─── Use Case Data ───────────────────────────────────────────────────────

export interface UseCaseApplication {
  title: string;
  humanLabel: string;
  description: string;
  icon?: string;
}

export interface UseCaseComparisonRow {
  aspect: string;
  traditional: string;
  digital: string;
}

export type UseCaseFAQ = {
  question: string;
  answer: string;
};

export type UseCaseProblem = {
  icon: string;
  before: string;
  after: string;
  image?: string;
};

export type UseCaseProcessStep = {
  step: number | string;
  title: string;
  description: string;
  image?: string;
};

export interface UseCase {
  slug: string;
  industry: string;
  shortDescription: string;
  icon?: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroStats?: { value: string; label: string }[];
  trustedLogos?: string[];
  applications: UseCaseApplication[];
  applicationsHeading: string;
  testimonials?: Testimonial[];
  faqs: UseCaseFAQ[];
  ctaHeading: string;
  ctaDescription: string;
  comparison?: UseCaseComparisonRow[];
  process?: UseCaseProcessStep[];
  whatToLookFor?: { title: string; points: string[] };
  whyItMatters?: { title: string; description: string };
  problems?: UseCaseProblem[];
  features?: { title: string; description: string; image?: string }[];
  benefits?: { title: string; items: { title: string; description: string; image?: string }[] };
  differentiators?: { title: string; items: { title: string; description: string; image?: string }[] };
  whoIsFor?: { title: string; items: { title: string; description: string; image?: string }[] };
  roadmap?: { title: string; items: { title: string; description: string; image?: string }[] };
  images?: string[];
}

// Aggregate all use cases into a single array
export const useCases: UseCase[] = [
  airlinesaviation,
  bfsi,
  coachingedtech,
  constructioninfrastructure,
  corporatelearningdevelopment,
  governmentngos,
  safetyemergency,
  universities,
];

export function getAllUseCaseSlugs(): string[] {
  return useCases.map((uc) => uc.slug);
}

export function getUseCaseBySlug(slug: string): UseCase | undefined {
  return useCases.find((uc) => uc.slug === slug);
}
