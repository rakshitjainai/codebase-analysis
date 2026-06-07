import { UseCase } from "../use-case-data";

export const safetyemergency: UseCase = {
    slug: "safety-emergency",
    industry: "Safety & Emergency Response",
    shortDescription:
      "Issue tamper-proof digital credentials for safety officers and emergency responders.",
    icon: "Siren",
    metaTitle:
      "Digital Credentials for Safety & Emergency Response | Certopus",
    metaDescription:
      "Issue tamper-proof digital credentials for safety officers and emergency responders. Instantly verify training, certifications, and compliance.",
    heroHeadline: "When *Lives* Are On The Line - Credentials Must Hold.",
    heroSubheadline:
      "Certopus helps safety officers, emergency responders, and security organizations issue tamper-proof digital credentials that are verified instantly - no paperwork, no delays, no doubt.",
    heroStats: [
      { value: "10M+", label: "Credentials Issued" },
      { value: "98%", label: "Audit Pass Rate" },
      { value: "0", label: "Credential Loss" },
      { value: "<60s", label: "Verification Time" },
    ],
    trustedLogos: [
      "/images/landing/qualistery.svg",
      "/images/landing/pdeu.png",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Paper certificates wear out, PDFs get edited, no real-time validity check",
        after: "Tamper-proof digital credentials verified instantly via public URL",
        icon: "FileX",
        image: "/images/use-cases/safety-emergency/tamper-proof-digital-certification.png",
      },
      {
        before: "Compliance audits with spreadsheets lead to gaps and liability",
        after: "Real-time reports on credential status, expiry, and completion rates",
        icon: "AlertTriangle",
        image: "/images/use-cases/safety-emergency/real-time-compliance-reports.png",
      },
      {
        before: "Manual credential checks delay deployment in emergencies",
        after: "One-click verification - know who is deployment-ready in seconds",
        icon: "Clock",
        image: "/images/use-cases/safety-emergency/one-click-deployment-verification.png",
      },
      {
        before: "Recertifications get missed - uncertified responders in the field",
        after: "Automated renewal reminders before certifications lapse",
        icon: "CalendarX",
        image: "/images/use-cases/safety-emergency/recertification-cycles-run-themselves.png",
      },
    ],
    applicationsHeading: "Choose the right credentialing model for your safety program",
    applications: [
      {
        title: "Safety & Compliance Training",
        description:
          "Verifiable badges for fire safety, first aid, disaster preparedness, HAZMAT handling, and emergency protocols.",
        icon: "Flame",
        humanLabel: "For Training Officers",
      },
      {
        title: "Certification & License Support",
        description:
          "Tamper-proof digital certificates for safety officers, wardens, and security personnel meeting regulatory standards.",
        icon: "BadgeCheck",
        humanLabel: "For Compliance Managers",
      },
      {
        title: "Onboarding & Deployment Readiness",
        description:
          "Know exactly who is certified and deployment-ready before they hit the field.",
        icon: "UserCheck",
        humanLabel: "For Operations Leads",
      },
      {
        title: "Refresher Training & Renewals",
        description:
          "Automate renewal reminders and re-issue credentials upon recertification.",
        icon: "RefreshCw",
        humanLabel: "For HR Coordinators",
      },
      {
        title: "Partner, Vendor & Volunteer Credentialing",
        description:
          "Verify every external responder and vendor partner meets your safety requirements before deployment.",
        icon: "Handshake",
        humanLabel: "For Volunteer Coordinators",
      },
      {
        title: "Audit-Ready Compliance Records",
        description:
          "Pull real-time reports on credential status, expiry dates, and training completion rates.",
        icon: "FileCheck",
        humanLabel: "For Audit Teams",
      },
    ],
    features: [
      {
        title: "Real-Time Verification - No Login Required",
        description:
          "Any regulator or partner verifies in seconds via a public URL. No accounts, no apps, no friction.",
      },
      {
        title: "Expiry Tracking Built Into Every Credential",
        description:
          "Automated reminders trigger renewals before lapse. Your team stays certified. Your liability stays low.",
      },
      {
        title: "Bulk Issuance - From 10 to 10,000 Recipients",
        description:
          "From a small team to an entire regional workforce after a mass training event.",
      },
      {
        title: "Tamper-Proof Digital Records",
        description:
          "Every credential is cryptographically secured. Forgery is impossible. Revocation is instant.",
      },
      {
        title: "White-Label Ready",
        description:
          "Issue credentials under your organization's brand and domain. Recipients share credentials that carry your authority.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Design Your Credential",
        description:
          "Use Certopus's template editor to build branded digital certificates and badges.",
        image: "/images/use-cases/safety-emergency/design-your-own-credential.png",
      },
      {
        step: 2,
        title: "Upload Your Recipients",
        description:
          "Bulk-import rosters via CSV or connect to your training platform.",
        image: "/images/use-cases/safety-emergency/upload-your-recepients.png",
      },
      {
        step: 3,
        title: "Issue With One Click",
        description:
          "Send credentials to individuals or entire cohorts instantly via email.",
        image: "/images/use-cases/safety-emergency/issue-with-one-click.png",
      },
      {
        step: 4,
        title: "Verify Instantly, Anywhere",
        description:
          "Any employer, regulator, or partner verifies via public link - no login required.",
        image: "/images/use-cases/safety-emergency/instant-verification.png",
      },
    ],
    testimonials: [
      {
        name: "George Morris",
        role: "Founder",
        company: "Platform",
        quote:
          "The interface is very user friendly and the service support is excellent.",
        image: "/images/landing/george.png",
        logo: "/images/landing/platform.svg",
      },
    ],
    faqs: [
      {
        question: "What are digital credentials for safety training?",
        answer:
          "Secure online certificates or badges that prove a person completed safety training or holds a certification. They include verifiable info about the issuer, program, and completion date.",
      },
      {
        question: "How do digital credentials help safety organizations?",
        answer:
          "They allow tracking certifications, training completion, and expiry dates in one place - simplifying compliance and ensuring only properly trained personnel deploy.",
      },
      {
        question: "Can credentials be verified instantly?",
        answer:
          "Yes. Each credential has a verification link that allows anyone to confirm authenticity instantly - no account needed.",
      },
      {
        question: "What certifications can be issued using Certopus?",
        answer:
          "Fire safety, first aid, CPR, disaster preparedness, HAZMAT handling, emergency response, safety officer certification, incident command, and workplace safety compliance.",
      },
      {
        question: "How does Certopus track certification expiry?",
        answer:
          "Certopus automatically tracks expiration dates and sends reminders when certifications are about to expire, allowing timely refresher training.",
      },
    ],
    ctaHeading: "Ready to Credential Your Safety Force?",
    ctaDescription:
      "See how Certopus replaces paper chaos with verified digital credentials in a 30-minute live demo.",
    whyItMatters: {
      title: "In an Emergency, Nobody Has Time to Search for Paperwork.",
      description: "When lives are at stake, your team's qualifications need to be provable in seconds, not hours. Yet most safety organizations still rely on paper certificates that get lost, PDFs anyone can edit, and spreadsheet trackers that fall behind reality. A single audit can expose hundreds of expired certifications. A single deployment can put uncertified responders in the field. The problem is not training. It is proof."
    },
    differentiators: {
      title: "What Changes When Your Safety Program Goes Digital",
      items: [
        { title: "Deployment Decisions Backed by Live Data", description: "Before dispatching a team, see exactly who holds valid certifications for the required protocols. No guesswork. No phone calls." },
        { title: "Recertification Cycles Run Themselves",
          description: "Automated alerts reach both responders and administrators 30, 14, and 7 days before any certification expires. No more lapsed credentials in the field.",
          image: "/images/use-cases/safety-emergency/recertification-cycles-run-themselves.png" },
        { title: "Multi-Agency Credentialing Under One Roof",
          description: "Partner organizations, volunteer teams, and contractors share a unified credentialing standard. Everyone operates on the same verified baseline.",
          image: "/images/use-cases/safety-emergency/multi-agency-credentialing.png" },
        { title: "Compliance Proof Available in Under 60 Seconds",
          description: "When an auditor or regulatory inspector arrives, you pull a structured compliance report instantly. No scrambling across filing cabinets.",
          image: "/images/use-cases/safety-emergency/compliance-proof-in-under-60-seconds.png" },
        { title: "Every Credential Is Independently Verifiable",
          description: "Regulators, partner agencies, and incident commanders verify credentials via public link. No accounts, no apps, no delays.",
          image: "/images/use-cases/safety-emergency/every-credential-independently-verifiable.png" }
      ]
    }
  ,
    images: [
      "/images/use-cases/safety-emergency/tamper-proof-digital-certification.png",
      "/images/use-cases/safety-emergency/real-time-compliance-reports.png",
      "/images/use-cases/safety-emergency/one-click-deployment-verification.png",
      "/images/use-cases/safety-emergency/recertification-cycles-run-themselves.png",
      "/images/use-cases/safety-emergency/design-your-own-credential.png",
      "/images/use-cases/safety-emergency/upload-your-recepients.png",
      "/images/use-cases/safety-emergency/issue-with-one-click.png",
      "/images/use-cases/safety-emergency/instant-verification.png",
      "/images/use-cases/safety-emergency/multi-agency-credentialing.png",
      "/images/use-cases/safety-emergency/compliance-proof-in-under-60-seconds.png",
      "/images/use-cases/safety-emergency/every-credential-independently-verifiable.png"
    ]
  };
