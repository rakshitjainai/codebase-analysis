import { UseCase } from "../use-case-data";

export const governmentngos: UseCase = {
    slug: "government-ngos",
    industry: "Government, NGOs & Public Sector",
    shortDescription:
      "Secure, verifiable digital credentials that turn training into traceable proof and participation into recognized achievement.",
    icon: "Building",
    metaTitle:
      "Digital Credentials for Government & NGOs | Certopus",
    metaDescription:
      "Certopus helps governments, NGOs, and public sector bodies issue secure, verifiable digital credentials for training programs, volunteer credentialing, and impact reporting.",
    heroHeadline: "*Millions* Trained. Proof? Often Missing.",
    heroSubheadline:
      "Certopus helps governments, NGOs, and public sector bodies turn training into traceable proof and participation into recognized achievement.",
    heroStats: [
      { value: "10M+", label: "Credentials Issued Globally" },
      { value: "98%", label: "Verification Accuracy" },
      { value: "150+", label: "Government & NGO Partners" },
      { value: "<60s", label: "Credential Issuance Time" },
    ],
    trustedLogos: [
      "/images/landing/pdeu.png",
      "/images/landing/qualistery.svg",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Paper certificates don't travel - get lost, forged, or never issued",
        after: "Portable digital credentials shareable instantly via email or SMS",
        icon: "FileX",
        image: "/images/use-cases/government-ngos/portable-digital-credentials-shareable-instantly.png",
      },
      {
        before: "Audits are guesswork without verifiable data",
        after: "Live credential data backing every impact report",
        icon: "BarChart3",
        image: "/images/use-cases/government-ngos/live-credential-data-backing-every-impact-report-audit-ready.png",
      },
      {
        before: "Field workers go unrecognized - credentials exist only in memory",
        after: "Verified digital credentials for every trained volunteer and worker",
        icon: "UserX",
        image: "/images/use-cases/government-ngos/verified-digital-credentials-for-every-field-worker.png",
      },
      {
        before: "Multi-partner programmes lack credential consistency",
        after: "Unified credentialing framework across all agencies and partners",
        icon: "Layers",
      },
    ],
    applicationsHeading: "Choose the right credentialing model for your programme",
    applications: [
      {
        title: "Skill Development & Workforce Enablement",
        description:
          "Tamper-proof credentials for beneficiaries of skilling, reskilling, and employability programmes.",
        icon: "TrendingUp",
        humanLabel: "For Programme Directors",
      },
      {
        title: "Compliance, Policy & Mandatory Training",
        description:
          "Certify completion of statutory learning and policy awareness with auditable trails.",
        icon: "Scale",
        humanLabel: "For Policy Officers",
      },
      {
        title: "Volunteer & Field Worker Credentialing",
        description:
          "Portable credentials for community mobilizers and frontline staff - verifiable in the field.",
        icon: "Heart",
        humanLabel: "For Field Coordinators",
      },
      {
        title: "Public-Private Partnerships",
        description:
          "Standardized credentialing across government bodies, NGOs, and training partners.",
        icon: "Handshake",
        humanLabel: "For Partnership Managers",
      },
      {
        title: "Impact Reporting & Outcome Verification",
        description:
          "Verifiable proof of training outcomes for donors, auditors, and oversight bodies.",
        icon: "BarChart3",
        humanLabel: "For M&E Teams",
      },
    ],
    features: [
      {
        title: "Beneficiaries Get Recognized Faster",
        description:
          "Graduates of skilling programmes share verified credentials directly with employers.",
      },
      {
        title: "Donors See Real-Time Programme Proof",
        description:
          "Impact reports backed by live credential data showing actual training outcomes.",
      },
      {
        title: "Compliance Risks Drop",
        description:
          "Completion records become tamper-proof and audit-ready with centralized tracking.",
      },
      {
        title: "Field Operations Run on Verified Trust",
        description:
          "Programme coordinators deploy only verified volunteers and trained field workers.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Connect Your Programme",
        description:
          "Sync with your LMS, training database, or upload beneficiary data via CSV.",
        image: "/images/use-cases/government-ngos/connect-your-programme-lms-sync-csv-upload.png",
      },
      {
        step: 2,
        title: "Design & Brand",
        description:
          "Customize with ministry branding, seals, and co-issuer logos.",
        image: "/images/use-cases/government-ngos/design-brand-ministry-seals-co-issuer-logos.png",
      },
      {
        step: 3,
        title: "Issue at Scale",
        description:
          "Automatically issue thousands of verifiable credentials. Beneficiaries receive via email or SMS.",
        image: "/images/use-cases/government-ngos/issue-at-scale-thousands-of-credentials-via-email-sms.png",
      },
      {
        step: 4,
        title: "Verify Anytime, Anywhere",
        description:
          "Employers, auditors, and field supervisors verify in seconds - no login needed.",
        image: "/images/use-cases/government-ngos/verify-anytime-anywhere-no-login-needed.png",
      },
    ],
    testimonials: [
      {
        name: "Abhinav Kapadia",
        role: "CFO",
        company: "PDEU",
        quote:
          "We reduced our costs by over 90% and increased engagement by over 50% compared to traditional certificates.",
        image: "/images/landing/abhinav.webp",
        logo: "/images/landing/pdeu.png",
      },
    ],
    faqs: [
      {
        question:
          "What are digital credentials for government and NGO programs?",
        answer:
          "Secure, verifiable certificates or badges issued online to confirm that a participant has completed a training program. Unlike paper, they can be verified instantly.",
      },
      {
        question:
          "How do digital credentials help government skilling programs?",
        answer:
          "They provide verifiable proof of training outcomes. Beneficiaries share credentials with employers; governments demonstrate measurable impact to auditors and donors.",
      },
      {
        question:
          "Can NGOs issue digital certificates for training programs?",
        answer:
          "Yes. NGOs can issue credentials for volunteer training, community development, skill-building workshops, and compliance training.",
      },
      {
        question: "How are Certopus credentials verified?",
        answer:
          "Every credential includes a unique verification link. Employers or regulators verify instantly online - no account required.",
      },
      {
        question:
          "What types of public sector programs can use digital credentials?",
        answer:
          "Skill development, compliance training, volunteer credentialing, workforce development, PPP programs, and government certification programs.",
      },
    ],
    ctaHeading: "Your Next Programme Deserves Verified Proof.",
    ctaDescription:
      "Join governments and NGOs that have turned training into trust. See how Certopus fits your programme in a 30-minute live demo.",
    whyItMatters: {
      title: "Millions Trained. Proof? Often Missing.",
      description: "Governments run thousands of programmes every year. Yet most completion records remain locked in PDFs, spreadsheets, or paper files invisible to employers, auditors, and international bodies. Physical documents get lost, forged, or simply never issued. Programme managers deploy only verified volunteers and trained field workers."
    },
    benefits: {
      title: "What Changes When Proof Becomes Portable",
      items: [
        { title: "Beneficiaries Get Recognized Faster",
          description: "Graduates of skilling programmes can share verified credentials directly with employers.",
          image: "/images/use-cases/government-ngos/portable-digital-credentials-shareable-instantly.png" },
        { title: "Donors See Real-Time Programme Proof",
          description: "Impact reports can be backed by live credential data showing actual training outcomes.",
          image: "/images/use-cases/government-ngos/live-credential-data-backing-every-impact-report-audit-ready.png" },
        { title: "Compliance Risks Drop",
          description: "Completion records become tamper-proof and audit-ready.",
          image: "/images/use-cases/government-ngos/compliance-risks-drop-tamper-proof-completion-records.png" },
        { title: "Field Operations Run on Verified Trust",
          description: "Programme coordinators deploy only verified volunteers and trained field workers.",
          image: "/images/use-cases/government-ngos/field-operations-run-on-verified-trust.png" }
      ]
    }
  ,
    images: [
      "/images/use-cases/government-ngos/portable-digital-credentials-shareable-instantly.png",
      "/images/use-cases/government-ngos/live-credential-data-backing-every-impact-report-audit-ready.png",
      "/images/use-cases/government-ngos/verified-digital-credentials-for-every-field-worker.png",
      "/images/use-cases/government-ngos/connect-your-programme-lms-sync-csv-upload.png",
      "/images/use-cases/government-ngos/design-brand-ministry-seals-co-issuer-logos.png",
      "/images/use-cases/government-ngos/issue-at-scale-thousands-of-credentials-via-email-sms.png",
      "/images/use-cases/government-ngos/verify-anytime-anywhere-no-login-needed.png",
      "/images/use-cases/government-ngos/compliance-risks-drop-tamper-proof-completion-records.png",
      "/images/use-cases/government-ngos/field-operations-run-on-verified-trust.png"
    ]
  };
