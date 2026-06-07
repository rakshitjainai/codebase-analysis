import { UseCase } from "../use-case-data";

export const universities: UseCase = {
    slug: "universities",
    industry: "Universities & Higher Education",
    shortDescription:
      "Automated certificate issuance and verification for academic institutions at scale.",
    icon: "School",
    metaTitle:
      "Digital Credential Platform for Universities | Certopus",
    metaDescription:
      "Automate certificate issuance, enable instant verification, and prevent fake academic credentials. Built for universities and academic institutions.",
    heroHeadline: "50,000 Certificates. *Zero Spreadsheets*.",
    heroSubheadline:
      "Certopus helps universities automate certificate issuance, enable instant credential verification, and prevent fake academic credentials - from a single centralized platform.",
    heroStats: [
      { value: "3,900+", label: "Organizations Worldwide" },
      { value: "160+", label: "Countries Reached" },
      { value: "10M+", label: "Credentials Issued" },
      { value: "0", label: "Fake Credentials" },
    ],
    trustedLogos: [
      "/images/landing/pdeu.png",
      "/images/landing/qualistery.svg",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Manual formatting, name corrections, template mismatches",
        after: "Standardized templates with bulk CSV upload - thousands in minutes",
        icon: "PenTool",
        image: "/images/use-cases/universities/bulk-csv-upload.png",
      },
      {
        before: "Email-based verification that delays employers and alumni",
        after: "Instant public verification portal with QR codes",
        icon: "MailX",
        image: "/images/use-cases/universities/instant-qr-verification-portal.png",
      },
      {
        before: "Rising fake certificate fraud damages trust",
        after: "Tamper-proof credentials with unique IDs and traceable records",
        icon: "ShieldAlert",
        image: "/images/use-cases/universities/tamper-proof-digital-certificate.png",
      },
      {
        before: "Department fragmentation - records scattered across systems",
        after: "Centralized academic credential database with historical records",
        icon: "Database",
      },
    ],
    applicationsHeading: "Choose the right credentialing model for your institution",
    applications: [
      {
        title: "Convocation Certificate Automation",
        description:
          "Bulk generate convocation certificates with standardized templates and integrated verification.",
        icon: "GraduationCap",
        humanLabel: "For Registrars",
      },
      {
        title: "Semester & Academic Achievement",
        description:
          "Eliminate departmental inconsistencies through structured issuance and centralized template control.",
        icon: "Trophy",
        humanLabel: "For Department Heads",
      },
      {
        title: "Online & Distance Education",
        description:
          "Verifiable digital certificates for remote learning and blended education models.",
        icon: "Globe",
        humanLabel: "For Online Program Directors",
      },
      {
        title: "Workshops, FDPs & Research",
        description:
          "Issue credentials for faculty development programs, institutional collaborations, and academic events.",
        icon: "Microscope",
        humanLabel: "For Research Coordinators",
      },
      {
        title: "Alumni Credential Verification",
        description:
          "Handle alumni verification requests via public portal instead of manual email exchanges.",
        icon: "UserSearch",
        humanLabel: "For Alumni Relations",
      },
    ],
    features: [
      {
        title: "Bulk Certificate Issuance",
        description:
          "Upload student data in bulk, use standardized branded templates, and issue thousands of certificates in minutes.",
      },
      {
        title: "Certificate Verification System",
        description:
          "Each credential includes unique ID, QR-based validation, and public verification portal access.",
      },
      {
        title: "Verifiable Digital Certificates & Badges",
        description:
          "Issue shareable, tamper-resistant credentials for placements, higher education admissions, and international applications.",
      },
      {
        title: "Centralized University Credential Database",
        description:
          "Store credentials permanently, maintain historical records, and enable alumni verification - reducing manual email validation.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Pilot Program",
        description:
          "Start with convocation certificates or a single department to validate the workflow.",
        image: "/images/use-cases/universities/pilot-program.png",
      },
      {
        step: 2,
        title: "Multi-Department Rollout",
        description:
          "Standardize templates and expand across academic programs and departments.",
        image: "/images/use-cases/universities/multi-department-rollout.png",
      },
      {
        step: 3,
        title: "Institution-Wide Governance",
        description:
          "Establish centralized credential management policies and verification standards.",
        image: "/images/use-cases/universities/institution-wide-governance.png",
      },
      {
        step: 4,
        title: "Alumni Portal Launch",
        description:
          "Enable self-service alumni verification and credential sharing for career opportunities.",
        image: "/images/use-cases/universities/alumni-portal-launch.png",
      },
    ],
    comparison: [
      {
        aspect: "Bulk Issuance",
        traditional: "Manual, error-prone",
        digital: "Automated bulk workflows",
      },
      {
        aspect: "Verification",
        traditional: "Email/phone follow-ups",
        digital: "Instant verification portal",
      },
      {
        aspect: "Fraud Prevention",
        traditional: "Limited protection",
        digital: "Verifiable ID & QR validation",
      },
      {
        aspect: "Template Control",
        traditional: "Difficult across departments",
        digital: "Centralized governance",
      },
      {
        aspect: "Alumni Access",
        traditional: "Slow, manual",
        digital: "Easy share & verify",
      },
    ],
    testimonials: [
      {
        name: "Abhinav Kapadia",
        role: "CFO",
        company: "PDEU",
        quote:
          "We reduced our costs by over 90% and increased student engagement by over 50% compared to our traditional certificates.",
        image: "/images/landing/abhinav.webp",
        logo: "/images/landing/pdeu.png",
      },
    ],
    faqs: [
      {
        question:
          "What is the best digital credential platform for universities?",
        answer:
          "The best platform supports bulk certificate issuance, instant verification, fraud prevention, and centralized academic credential management.",
      },
      {
        question: "Can universities automate certificate issuance?",
        answer:
          "Yes. Certificate automation software allows institutions to issue certificates in bulk using standardized templates.",
      },
      {
        question: "How does a certificate verification system work?",
        answer:
          "Each credential contains a verification method such as a unique ID or QR code linked to an online verification portal.",
      },
      {
        question: "How do digital certificates prevent fake credentials?",
        answer:
          "They use traceable identifiers and verification portals, reducing forgery risk significantly.",
      },
      {
        question:
          "How do employers verify academic credentials quickly?",
        answer:
          "Through an online verification portal or QR-based credential validation system - no phone calls or emails needed.",
      },
    ],
    ctaHeading: "Ready to Modernize Academic Credential Management?",
    ctaDescription:
      "See how Certopus handles certificate issuance at scale for your institution in a 30-minute live demo.",
    whyItMatters: {
      title: "50,000 Graduates. One Registrar. Zero Room for Error.",
      description: "Universities issue thousands of certificates every semester across convocations, workshops, FDPs, and online programs. Most still rely on manual formatting, ad-hoc templates, and email-based verification. The result: delayed issuance, inconsistent branding, rising fake credential risks, and registrar teams buried in verification requests from employers and embassies."
    },
    differentiators: {
      title: "Why Universities Are Moving to Digital Credentials",
      items: [
        { title: "Registrar Workload Drops by 80%", description: "Automated bulk issuance replaces manual formatting, name corrections, and one-by-one email dispatch across departments." },
        { title: "Employers Verify Without Calling You", description: "A public verification portal means your registrar never handles another verification email from an employer or embassy." },
        { title: "Fake Credentials Stop at Source", description: "Every credential carries a unique tamper-proof ID. Forged certificates are instantly detectable by anyone with the verification link." }
      ]
    },
    benefits: {
      title: "What Changes When Your Institution Goes Digital",
      items: [
        { title: "Convocation Day Runs Itself",
          description: "Upload your graduate list, select the template, and issue 10,000 verified certificates before the ceremony ends.",
          image: "/images/use-cases/universities/convocation-day-runs-itself.png" },
        { title: "Cross-Department Consistency",
          description: "Centralized template governance ensures every department issues credentials that match your institution's brand standards.",
          image: "/images/use-cases/universities/cross-department-consistency.png" },
        { title: "Alumni Become Verifiable Instantly",
          description: "Past graduates can request and share verified credentials without burdening your administrative staff.",
          image: "/images/use-cases/universities/alumni-become-verifiable-instantly.png" }
      ]
    }
  ,
    images: [
      "/images/use-cases/universities/bulk-csv-upload.png",
      "/images/use-cases/universities/instant-qr-verification-portal.png",
      "/images/use-cases/universities/tamper-proof-digital-certificate.png",
      "/images/use-cases/universities/pilot-program.png",
      "/images/use-cases/universities/multi-department-rollout.png",
      "/images/use-cases/universities/institution-wide-governance.png",
      "/images/use-cases/universities/alumni-portal-launch.png",
      "/images/use-cases/universities/convocation-day-runs-itself.png",
      "/images/use-cases/universities/cross-department-consistency.png",
      "/images/use-cases/universities/alumni-become-verifiable-instantly.png"
    ]
  };
