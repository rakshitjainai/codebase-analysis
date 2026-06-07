import { UseCase } from "../use-case-data";

export const constructioninfrastructure: UseCase = {
    slug: "construction-infrastructure",
    industry: "Construction, Infrastructure & Real Estate",
    shortDescription:
      "Issue tamper-proof digital credentials for site safety, trade qualifications, and compliance.",
    icon: "HardHat",
    metaTitle:
      "Digital Credentials for Construction & Real Estate | Certopus",
    metaDescription:
      "Issue, manage, and verify digital credentials for construction workers, contractors, and site safety compliance. Trusted by construction firms worldwide.",
    heroHeadline: "Built Sites Demand *Verified* People.",
    heroSubheadline:
      "Stop chasing paper certificates. Certopus turns safety training, trade qualifications, and compliance records into tamper-proof digital credentials - ready in minutes, verifiable in seconds.",
    heroStats: [
      { value: "10M+", label: "Credentials Issued" },
      { value: "180+", label: "Countries Supported" },
      { value: "98%", label: "Audit Pass Rate" },
      { value: "<2min", label: "Average Issuance Time" },
    ],
    trustedLogos: [
      "/images/landing/qualistery.svg",
      "/images/landing/pdeu.png",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Physical training records go missing before audits",
        after: "Every credential stored, searchable, and verifiable forever",
        icon: "FileX",
        image: "/images/use-cases/construction-infrastructure/every-credential-stored-searchable-verifiable-audit-ready.png",
      },
      {
        before: "No instant way to confirm subcontractor qualifications on-site",
        after: "QR scan verification - any device, any location, no login",
        icon: "SearchX",
        image: "/images/use-cases/construction-infrastructure/qr-scan-verification-confirm-subcontractor-qualifications-on-site.png",
      },
      {
        before: "Managing expiry dates across 50 trades and 200 workers manually",
        after: "Automated expiry alerts before certifications lapse",
        icon: "CalendarX",
        image: "/images/use-cases/construction-infrastructure/expiry-alert.png",
      },
      {
        before: "Subcontractors bring records in their own formats - no single source of truth",
        after: "Unified credentialing ecosystem for all workers and vendors",
        icon: "FolderOpen",
      },
    ],
    applicationsHeading: "Choose the right safety compliance model for your site",
    applications: [
      {
        title: "Site Safety & Statutory Compliance",
        description:
          "Digital certificates for safety induction, OSHA-equivalent programs, equipment handling, and regulatory certifications.",
        icon: "ShieldCheck",
        humanLabel: "For Safety Officers",
      },
      {
        title: "Trade & Skill-Based Certification",
        description:
          "Verifiable credentials for electricians, plumbers, welders, masons, crane operators.",
        icon: "Wrench",
        humanLabel: "For Site Supervisors",
      },
      {
        title: "Project-Specific Readiness",
        description:
          "Issue project-specific credentials for unique site safety plans and specialized tools.",
        icon: "ClipboardCheck",
        humanLabel: "For Project Managers",
      },
      {
        title: "Contractor & Vendor Credentialing",
        description:
          "Set minimum credential requirements before any contractor receives site access clearance.",
        icon: "Handshake",
        humanLabel: "For Procurement Leads",
      },
      {
        title: "Workforce Progression Pathways",
        description:
          "Structured credential pathways from apprentice to foreman to site supervisor.",
        icon: "ArrowUpRight",
        humanLabel: "For HR Directors",
      },
      {
        title: "Real Estate Developer Compliance",
        description:
          "Unified compliance dashboard across multiple sites and contractor pools.",
        icon: "Building2",
        humanLabel: "For Developers",
      },
    ],
    features: [
      {
        title: "Mobile-First, Field-Ready",
        description:
          "Issue and verify credentials from any device on-site. No desktop required. No Wi-Fi dependency.",
      },
      {
        title: "Auto-Expiry Alerts",
        description:
          "Automated notifications reach both workers and administrators before safety certifications expire.",
      },
      {
        title: "Tamper-Proof Credential Authenticity",
        description:
          "Every credential is independently verifiable and structurally impossible to forge.",
      },
      {
        title: "Live Compliance Dashboard",
        description:
          "One unified view - who is compliant, who is pending, who has credentials approaching expiry.",
      },
      {
        title: "Integrates With Your Stack",
        description:
          "API-ready connections to HRMS, LMS, project management tools, and site access control platforms.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Design Your Credential",
        description:
          "Use templates purpose-built for construction, or customize with your company logo and expiry rules.",
        image: "/images/use-cases/construction-infrastructure/.-design-your-credential-templates-company-branding.png",
      },
      {
        step: 2,
        title: "Issue in Bulk or One-by-One",
        description:
          "Upload a roster CSV after group training or issue instantly from a mobile device on-site.",
        image: "/images/use-cases/construction-infrastructure/issue-in-bulk-or-one-by-one-csv-upload-or-mobile-on-site.png",
      },
      {
        step: 3,
        title: "Workers Receive & Share",
        description:
          "Each worker gets a digital credential with QR code - stored in wallet, email, or LinkedIn.",
        image: "/images/use-cases/construction-infrastructure/workers-receive-share-qr-credential-in-wallet-email-linkedin.png",
      },
      {
        step: 4,
        title: "Anyone Verifies Instantly",
        description:
          "Site managers, inspectors, and clients scan QR or click link to confirm in real time.",
        image: "/images/use-cases/construction-infrastructure/anyone-verifies-instantly-qr-scan-any-device-any-location.png",
      },
    ],
    testimonials: [
      {
        name: "Andrew Pepper",
        role: "Director",
        company: "Accri",
        quote:
          "10/10 for ease of use, creative design, and impeccable automation functionality.",
        logo: "/images/landing/accri.png",
      },
    ],
    faqs: [
      {
        question:
          "Do workers need a smartphone to receive digital credentials?",
        answer:
          "No. Workers receive credentials via email with a shareable link and printable QR code. A smartphone makes sharing easier but isn't required.",
      },
      {
        question:
          "Can inspectors verify credentials without a Certopus account?",
        answer:
          "Yes. Anyone can verify by scanning the QR code or opening the verification link - no account needed.",
      },
      {
        question:
          "How does Certopus handle credential expiry for safety-critical roles?",
        answer:
          "You define expiry rules per credential type. Certopus sends renewal reminders and can auto-revoke after a defined date.",
      },
      {
        question:
          "Can we issue credentials on-site immediately after a training session?",
        answer:
          "Yes. Upload attendance and issue verified credentials to the entire cohort within minutes - directly from a tablet or laptop.",
      },
    ],
    ctaHeading: "Your Next Site Induction Should Be Digital.",
    ctaDescription:
      "See how Certopus handles safety credentialing for construction teams in a 30-minute live demo.",
    whyItMatters: {
      title: "A Missing Certificate Is a Site Shutdown.",
      description: "Construction sites run on trust that your crew is trained, certified, and compliant. But paper-based systems are failing at every turn. Certificates go missing between sites. Subcontractors arrive with records in four different formats. Expiration dates slip through spreadsheets. When an inspector walks on-site, your safety officer should not be rifling through filing cabinets. Certopus was built for environments where a missing certification is a safety incident, a legal liability, or a project stoppage."
    },
    differentiators: {
      title: "What Changes When Your Site Goes Digital",
      items: [
        { title: "Site Access Becomes Credential-Gated", description: "Set minimum credential requirements per site. No valid safety induction? No site access. Automated and enforceable without manual gatekeeping." },
        { title: "Subcontractor Onboarding Drops From Days to Minutes", description: "Contractors upload their credentials once. Your procurement team validates instantly. No chasing paperwork across three agencies." },
        { title: "Surprise Audits Become Non-Events", description: "Every credential, completion date, and expiry is visible in a single live dashboard. Pull compliance reports in under 60 seconds." },
        { title: "Multi-Site Visibility in One View", description: "Real estate developers managing 15 sites and 200 contractors get one unified compliance dashboard instead of 15 spreadsheets." }
      ]
    }
  ,
    images: [
      "/images/use-cases/construction-infrastructure/every-credential-stored-searchable-verifiable-audit-ready.png",
      "/images/use-cases/construction-infrastructure/qr-scan-verification-confirm-subcontractor-qualifications-on-site.png",
      "/images/use-cases/construction-infrastructure/expiry-alert.png",
      "/images/use-cases/construction-infrastructure/.-design-your-credential-templates-company-branding.png",
      "/images/use-cases/construction-infrastructure/issue-in-bulk-or-one-by-one-csv-upload-or-mobile-on-site.png",
      "/images/use-cases/construction-infrastructure/workers-receive-share-qr-credential-in-wallet-email-linkedin.png",
      "/images/use-cases/construction-infrastructure/anyone-verifies-instantly-qr-scan-any-device-any-location.png"
    ]
  };
