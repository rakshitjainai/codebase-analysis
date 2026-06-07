import { UseCase } from "../use-case-data";

export const airlinesaviation: UseCase = {
    slug: "airlines-aviation",
    industry: "Airlines & Aviation",
    shortDescription:
      "Issue, manage, and verify digital credentials for aviation compliance and crew certification.",
    icon: "Plane",
    metaTitle:
      "Digital Credentials for Airlines & Aviation | Certopus",
    metaDescription:
      "Certopus helps airlines and aviation organizations issue, manage, and verify digital credentials - from compliance certifications to performance badges - with instant verification.",
    heroHeadline: "Your Crew Is Certified. Can You Prove It in 10 Seconds?",
    heroSubheadline:
      "Airlines run on compliance. Every pilot, engineer, cabin crew member, and ground handler carries a stack of certifications, but managing, verifying, and renewing them across thousands of employees is a logistical nightmare. Certopus turns aviation training records into verifiable digital credentials, trusted, tamper-proof, and ready when regulators ask. It replaces that chaos with digital credentials that live in the cloud, verify instantly, and never get lost in a filing cabinet.",
    heroStats: [
      { value: "80%", label: "reduction in time spent managing and verifying training records" },
      { value: "0", label: "credential loss, every certificate stored, searchable, and verifiable forever" },
      { value: "3x", label: "increase in employee engagement with digital badges shared on professional networks" },
      { value: "Instant", label: "audit response, provide a complete compliance credential trail in under a minute" },
    ],
    trustedLogos: [
      "/images/landing/qualistery.svg",
      "/images/landing/pdeu.png",
      "/images/landing/platform.svg",
      "/images/landing/accri.png",
    ],
    problems: [
      {
        before: "Paper certs get lost, forged, or expire silently",
        after: "Digital credentials that live in the cloud - verified instantly",
        icon: "FileX",
        image: "/images/use-cases/airlines-aviation/cloud-credential-vault.png",
      },
      {
        before: "Compliance audits turn into chaotic scrambles",
        after: "Complete credential trail available in under a minute",
        icon: "AlertOctagon",
        image: "/images/use-cases/airlines-aviation/audit-response-drops-to-minutes.png",
      },
      {
        before: "Deployment delayed by manual verification bottlenecks",
        after: "One-click verification - no accounts, no friction",
        icon: "Clock",
        image: "/images/use-cases/airlines-aviation/one-click-verification---no-accounts-no-friction.png",
      },
      {
        before: "Renewal tracking falls through the cracks",
        after: "Automated expiry alerts before certifications lapse",
        icon: "CalendarX",
        image: "/images/use-cases/airlines-aviation/recurrent-training-tracks-itself.png",
      },
    ],
    applicationsHeading: "Built for Every Role in the Aviation Ecosystem",
    applications: [
      {
        title: "Compliance & Regulatory Training",
        description:
          "Issue verifiable digital certificates for aviation safety protocols, emergency procedures, medical fitness assessments, and mandatory regulatory training under ICAO, DGCA, FAA, or EASA frameworks. When an auditor asks for proof of compliance, your team answers in seconds, not days.",
        icon: "ShieldCheck",
        humanLabel: "For Compliance Managers",
      },
      {
        title: "Pilot & Crew Onboarding",
        description:
          "Every new pilot, cabin crew member, and engineer goes through weeks of induction. Certopus issues role-specific credentials that confirm readiness, and makes recurrent training records just as easy to track. No more chasing HR for training completion status. Credentials speak for themselves.",
        icon: "Users",
        humanLabel: "For HR Directors",
      },
      {
        title: "Ground Operations & Technical Staff",
        description:
          "From baggage handlers to aircraft engineers, ground operations require precision and certification. Issue digital badges for safety certifications, equipment handling, and airside access qualifications.",
        icon: "Wrench",
        humanLabel: "For Operations Managers",
      },
      {
        title: "Performance Recognition & Operational Excellence",
        description:
          "Recognize top-performing cabin crew, punctuality champions, and leadership program graduates with branded digital badges they're proud to share. Performance culture isn't built in boardrooms, it's built in moments of recognition.",
        icon: "Award",
        humanLabel: "For Team Leads",
      },
      {
        title: "Aircraft Type Ratings & Skill Progression",
        description:
          "Track and credential aircraft type certifications, simulator training completions, and role transitions. When a pilot qualifies on a new aircraft type, that credential is instantly verifiable and part of their professional record.",
        icon: "Plane",
        humanLabel: "For Training Captains",
      },
      {
        title: "Partner & Vendor Credentialing",
        description:
          "Airport lounges, ground handlers, third-party caterers, and maintenance contractors all need certified staff. Issue Certopus credentials to your entire partner ecosystem, and verify their team's qualifications before they step airside.",
        icon: "Handshake",
        humanLabel: "For Vendor Managers",
      },
    ],
    features: [
      {
        title: "Bulk Issuance for Large Workforces",
        description:
          "Thousands of credentials with zero manual effort - from 10 to 10,000 recipients.",
      },
      {
        title: "Expiry Management with Automated Reminders",
        description:
          "Automated notifications before certifications lapse. Never caught with expired credentials in an audit.",
      },
      {
        title: "Real-Time Public Verification",
        description:
          "One click. Any device. Any location. No account needed for verifiers.",
      },
      {
        title: "API and LMS Integrations",
        description:
          "Connects to your existing LMS, HRMS, or training platform. Credentials issue automatically.",
      },
      {
        title: "Analytics Dashboard",
        description:
          "Track issuance, views, shares, and verification events across your entire credentialing program.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Design Your Credential",
        description:
          "Set expiry dates, attach skill metadata, and brand with your airline's identity.",
        image: "/images/use-cases/airlines-aviation/design-your-own-credential.png",
      },
      {
        step: 2,
        title: "Issue in Bulk or Individually",
        description:
          "Upload roster CSV after training or issue instantly from a mobile device on-site.",
        image: "/images/use-cases/airlines-aviation/bulk-issuance.png",
      },
      {
        step: 3,
        title: "Recipients Access & Share",
        description:
          "Shareable credential link, downloadable PDF, LinkedIn posting - works both ways.",
        image: "/images/use-cases/airlines-aviation/recipients-access-share-shareable-credential.png",
      },
      {
        step: 4,
        title: "Verify in Real Time",
        description:
          "Auditors, partners, and authorities verify credentials instantly - no calls, no paperwork.",
        image: "/images/use-cases/airlines-aviation/one-click-verification---no-accounts-no-friction.png",
      },
    ],
    testimonials: [
      {
        name: "Yan Kugel",
        role: "Director",
        company: "Qualistery",
        quote:
          "We need to issue high-quality and traceable certificates. Certopus allows us to do it easily and efficiently.",
        logo: "/images/landing/qualistery.svg",
      },
    ],
    faqs: [
      {
        question:
          "Can Certopus integrate with our existing LMS or HRMS?",
        answer:
          "Yes. Certopus offers REST API access and pre-built integrations with popular LMS and HR platforms. If your system supports webhooks or CSV export, you can automate credential issuance without any custom development.",
      },
      {
        question:
          "Can credentials include expiry dates for recurrent training?",
        answer:
          "Absolutely. Every credential can carry a configurable expiry date. Certopus sends automated reminders to both the employee and the issuing organization before certifications lapse, so you're never caught off guard in an audit.",
      },
      {
        question:
          "How does verification work for regulators or auditors?",
        answer:
          "Each credential has a unique public verification URL. Any regulator, auditor, or partner can verify it instantly, no account needed, no login required. They see the credential, the issuing organization, and the validity status in real time.",
      },
      {
        question:
          "Is Certopus suitable for credentialing external vendors and partners?",
        answer:
          "Yes. You can issue credentials to anyone , including third-party ground handlers, airport lounges, maintenance contractors, and catering partners. You set the credential criteria; Certopus handles the issuance and verification.",
      },
      {
        question: "What happens to credentials if an employee leaves?",
        answer:
          "Credentials belong to the individual. They remain in the recipient's digital wallet and can be verified independently. You can revoke or expire credentials centrally, but the employee retains access to their legitimate certifications.",
      },
    ],
    ctaHeading: "Ready to Modernize How Your Airline Manages Credentials?",
    ctaDescription:
      "Whether you're a regional carrier managing 500 staff or a global airline with 50,000 employees, Certopus scales to your operation. Start issuing verifiable digital credentials today, no long implementation cycles, no IT overhaul required. Certopus. Because in aviation, credentials aren't optional, and neither is trust.",
    whyItMatters: {
      title: "A Regulator Asked. Your Team Scrambled. It Should Not Work That Way.",
      description: "Between DGCA, ICAO, EASA, and FAA requirements, plus internal training programs, vendor certifications, and recurrent training cycles, aviation teams are drowning in manual verification. A single audit can expose hundreds of outdated certifications. By then, it is already a compliance risk. The problem is not training. It is proof. Certopus makes proof instant, verifiable, and permanent."
    },
    benefits: {
      title: "What Changes When Your Aviation Team Goes Digital",
      items: [
        { 
          title: "Crew Deployment Becomes Instant", 
          description: "Before assigning a crew, see exactly who holds valid type ratings, safety certifications, and recurrent training records. No calls. No guesswork.",
          image: "/images/use-cases/airlines-aviation/crew-deployment-becomes-instant.png",
        },
        { 
          title: "Recurrent Training Tracks Itself", 
          description: "Automated reminders reach both crew and management before any certification expires. No more surprise lapses during line checks.",
          image: "/images/use-cases/airlines-aviation/recurrent-training-tracks-itself.png",
        },
        { 
          title: "Vendor Access Becomes Credential-Gated",
          description: "Ground handlers, caterers, and maintenance contractors carry verifiable proof of training. Your operations team validates before they step airside.",
          image: "/images/use-cases/airlines-aviation/vendor-access-becomes-credential-gated.png",
        },
        { 
          title: "Audit Response Drops to Minutes", 
          description: "Structured compliance reports by crew role, certification type, or recurrency cycle. Available in under 60 seconds.",
          image: "/images/use-cases/airlines-aviation/audit-response-drops-to-minutes.png",
        }
      ]
    },
    images: [
      "/images/use-cases/airlines-aviation/cloud-credential-vault.png",
      "/images/use-cases/airlines-aviation/one-click-verification---no-accounts-no-friction.png",
      "/images/use-cases/airlines-aviation/crew-deployment-becomes-instant.png",
      "/images/use-cases/airlines-aviation/recurrent-training-tracks-itself.png",
      "/images/use-cases/airlines-aviation/audit-response-drops-to-minutes.png",
      "/images/use-cases/airlines-aviation/bulk-issuance.png",
      "/images/use-cases/airlines-aviation/design-your-own-credential.png",
      "/images/use-cases/airlines-aviation/recipients-access-share-shareable-credential.png",
      "/images/use-cases/airlines-aviation/verify-in-real-time.png",
      "/images/use-cases/airlines-aviation/vendor-access-becomes-credential-gated.png"
    ]
  };
