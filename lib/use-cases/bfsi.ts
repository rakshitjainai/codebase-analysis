import { UseCase } from "../use-case-data";

export const bfsi: UseCase = {
    slug: "bfsi",
    industry: "Banking, Financial Services & Insurance",
    shortDescription:
      "Secure digital credentials for compliance, financial training, and BFSI workforce certification.",
    icon: "Landmark",
    metaTitle:
      "Best Digital Credentialing Platform for BFSI | Certopus",
    metaDescription:
      "Issue verifiable digital certificates and badges for banking, insurance, and financial services. Compliance training, advisor certification, and audit-ready records.",
    heroHeadline: "*Trust* Is Earned Through Proof.",
    heroSubheadline:
      "Certopus helps banks, financial institutions, and insurance companies issue verifiable digital credentials that prove expertise, compliance readiness, and professional development.",
    heroStats: [
      { value: "3,900+", label: "Organizations Worldwide" },
      { value: "98%", label: "Verification Accuracy" },
      { value: "10M+", label: "Credentials Issued" },
      { value: "<60s", label: "Credential Issuance Time" },
    ],
    trustedLogos: [
      "/images/landing/qualistery.svg",
      "/images/landing/pdeu.png",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Certificates stored in emails or PDFs - easy to forge",
        after: "Secure, tamper-proof digital credentials with verification IDs",
        icon: "ShieldAlert",
      },
      {
        before: "Difficult verification creates compliance risks",
        after: "One-click verification for auditors and regulators",
        icon: "FileSearch",
        image: "/images/use-cases/bfsi/one-click-verification-for-auditors-regulators-2.png",
      },
      {
        before: "Poor tracking of employee certifications across teams",
        after: "Centralized credential management with expiry alerts",
        icon: "FolderSearch",
        image: "/images/use-cases/bfsi/centralized-credential-management-with-expiry-alerts.png",
      },
      {
        before: "Manual admin effort for every compliance cycle",
        after: "Automated bulk issuance linked to your LMS and HRMS",
        icon: "Clock",
      },
    ],
    applicationsHeading: "Choose the right credentialing model for your institution",
    applications: [
      {
        title: "Compliance & Regulatory Training",
        description:
          "Issue credentials for AML, KYC, risk management, fraud prevention, and regulatory learning.",
        icon: "Scale",
        humanLabel: "For Compliance Officers",
      },
      {
        title: "Role-Based Certification",
        description:
          "Recognize certified relationship managers, financial analysts, underwriters, and advisors.",
        icon: "UserCheck",
        humanLabel: "For HR Leaders",
      },
      {
        title: "Product & Sales Enablement",
        description:
          "Validate product knowledge, advisory readiness, and financial sales training.",
        icon: "Target",
        humanLabel: "For Sales Directors",
      },
      {
        title: "Continuing Professional Development",
        description:
          "Track ongoing education, renewal cycles, and mandatory learning for regulated roles.",
        icon: "TrendingUp",
        humanLabel: "For L&D Managers",
      },
      {
        title: "Agent & Partner Credentialing",
        description:
          "Credential external brokers, agents, advisors, and channel partners with verified proof.",
        icon: "Handshake",
        humanLabel: "For Partner Managers",
      },
    ],
    features: [
      {
        title: "Verifiable by Design",
        description:
          "Every credential can be checked online, reducing certificate fraud and protecting institutional credibility.",
      },
      {
        title: "Easy to Issue at Scale",
        description:
          "Create and send digital credentials in bulk for employees, advisors, agents, and partners.",
      },
      {
        title: "Better Audit Readiness",
        description:
          "Clear records of completed certifications and renewal timelines for compliance reporting.",
      },
      {
        title: "More Than a Certificate",
        description:
          "Each credential carries structured information that adds trust, context, and professional value.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Create Credential Templates",
        description:
          "Build branded templates with dynamic fields - employee name, program, completion date, credential ID.",
        image: "/images/use-cases/bfsi/create-credential-file.png",
      },
      {
        step: 2,
        title: "Import or Integrate",
        description:
          "Upload via CSV or connect with LMS and HR software to trigger automated issuance.",
        image: "/images/use-cases/bfsi/import-or-integrate.png",
      },
      {
        step: 3,
        title: "Issue & Verify",
        description:
          "Credentials are sent automatically with verification links and optional QR codes.",
        image: "/images/use-cases/bfsi/issue-and-verify.png",
      },
      {
        step: 4,
        title: "Audit Anytime",
        description:
          "Pull real-time compliance reports and credential status across your entire workforce.",
        image: "/images/use-cases/bfsi/audit-anytime.png",
      },
    ],
    comparison: [
      {
        aspect: "Verification",
        traditional: "Email/phone follow-ups",
        digital: "Instant online verification",
      },
      {
        aspect: "Fraud Prevention",
        traditional: "Limited protection",
        digital: "Tamper-proof with unique IDs",
      },
      {
        aspect: "Audit Readiness",
        traditional: "Manual record gathering",
        digital: "Real-time compliance dashboard",
      },
      {
        aspect: "Issuance Speed",
        traditional: "Days to weeks",
        digital: "Minutes - automated",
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
        question: "What is digital credentialing in BFSI?",
        answer:
          "Digital credentialing in BFSI is the process of issuing secure, verifiable digital certificates and badges for banking, financial services, and insurance training, compliance, and professional development.",
      },
      {
        question: "How can banks use digital credentials?",
        answer:
          "Banks can use digital credentials for AML and KYC certification, employee training, role-based learning, product enablement, and compliance tracking.",
      },
      {
        question:
          "Can insurance companies issue digital badges to agents?",
        answer:
          "Yes. Insurance companies can issue digital badges and certificates to agents, brokers, and advisors for training completion, product knowledge, and regulatory programs.",
      },
      {
        question:
          "Why are verifiable credentials important in financial services?",
        answer:
          "Verifiable credentials help reduce fraud, improve trust, simplify audits, and provide quick proof of certification and training completion.",
      },
      {
        question:
          "Can Certopus support partner and advisor credentialing?",
        answer:
          "Yes. Certopus supports credentialing for external agents, brokers, advisors, partners, and internal teams from a single platform.",
      },
    ],
    ctaHeading: "Ready to Modernize BFSI Credentialing?",
    ctaDescription:
      "See how Certopus handles compliance credentialing, advisor certification, and audit-ready records for financial institutions in a 30-minute live demo.",
    whyItMatters: {
      title: "Regulators Don't Accept 'We Think They're Certified.'",
      description: "In banking and insurance, a missed certification is a compliance violation. A forged credential is a reputational crisis. Yet most institutions still track employee and advisor training in spreadsheets, email threads, and disconnected LMS reports. When auditors arrive, teams scramble to reconstruct certification records from five different systems. Certopus replaces that with a single verifiable layer on top of your existing training infrastructure."
    },
    benefits: {
      title: "What Changes When Trust Becomes Verifiable",
      items: [
        { title: "Audit Response Time Drops to Minutes",
          description: "Pull structured compliance reports by team, role, or certification type from a single dashboard instead of chasing spreadsheets across departments.",
          image: "/images/use-cases/bfsi/audit-response-time-drops-to-minutes.png" },
        { title: "Advisor Networks Stay Certified",
          description: "External brokers, agents, and partners carry verifiable proof of product training that your compliance team can validate without manual follow-up.",
          image: "/images/use-cases/bfsi/advisor-networks-stay-certified.png" },
        { title: "Renewal Gaps Disappear",
          description: "Automated expiry tracking and renewal reminders ensure no employee or partner operates with lapsed certifications.",
          image: "/images/use-cases/bfsi/renewal-gaps-disappear.png" },
        { title: "Training Becomes a Competitive Advantage",
          description: "Certified advisors share credentials on LinkedIn, signaling expertise to clients and prospects - building trust before the first conversation.",
          image: "/images/use-cases/bfsi/training-becomes-a-competitive-advantage-linkedin-credential-sharing.png" }
      ]
    },
    differentiators: {
      title: "Built for Industries Where Credentials Are Not Optional",
      items: [
        { title: "Compliance-Grade Verification",
          description: "Every credential carries a unique ID with a public verification page that auditors and regulators can check instantly without contacting your team.",
          image: "/images/use-cases/bfsi/compliance-grade-verification-unique-id-public-verification-page.png" },
        { title: "One Platform for Internal and External",
          description: "Manage employee certifications, agent qualifications, and partner credentials from a single workspace instead of juggling separate systems.",
          image: "/images/use-cases/bfsi/one-platform-for-internal-external-single-workspace.png" },
        { title: "Structured Metadata on Every Credential",
          description: "Credentials carry the issuing authority, program details, completion date, and expiry date. Not just a pretty PDF.",
          image: "/images/use-cases/bfsi/structured-metadata-on-every-credential-not-just-a-pretty-pdf.png" },
        { title: "Integrates With Your Existing LMS and HRMS",
          description: "Certopus layers on top of your current training stack. No rip-and-replace required.",
          image: "/images/use-cases/bfsi/seamless-integeration.png" }
      ]
    },
    whoIsFor: {
      title: "Who Uses Certopus in Financial Services",
      items: [
        { title: "Compliance Teams at Banks", description: "Track AML, KYC, and regulatory training completion across branches and business units with exportable audit trails." },
        { title: "Insurance Training Departments", description: "Credential agents and brokers for product knowledge, regulatory readiness, and sales qualification before they engage clients." },
        { title: "Wealth Management Firms", description: "Validate advisory certifications, fiduciary training, and continuing professional development for client-facing teams." },
        { title: "Fintech L&D Teams", description: "Issue verifiable micro-credentials for technical certifications, product readiness, and compliance training in fast-moving organizations." }
      ]
    }
  ,
    images: [
      "/images/use-cases/bfsi/one-click-verification-for-auditors-regulators-2.png",
      "/images/use-cases/bfsi/centralized-credential-management-with-expiry-alerts.png",
      "/images/use-cases/bfsi/create-credential-file.png",
      "/images/use-cases/bfsi/import-or-integrate.png",
      "/images/use-cases/bfsi/issue-and-verify.png",
      "/images/use-cases/bfsi/audit-anytime.png",
      "/images/use-cases/bfsi/audit-response-time-drops-to-minutes.png",
      "/images/use-cases/bfsi/advisor-networks-stay-certified.png",
      "/images/use-cases/bfsi/renewal-gaps-disappear.png",
      "/images/use-cases/bfsi/training-becomes-a-competitive-advantage-linkedin-credential-sharing.png",
      "/images/use-cases/bfsi/compliance-grade-verification-unique-id-public-verification-page.png",
      "/images/use-cases/bfsi/one-platform-for-internal-external-single-workspace.png",
      "/images/use-cases/bfsi/structured-metadata-on-every-credential-not-just-a-pretty-pdf.png",
      "/images/use-cases/bfsi/seamless-integeration.png"
    ]
  };
