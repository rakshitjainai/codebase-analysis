import React from "react";
import { Playfair_Display } from "next/font/google";
import {
  Layout,
  Layers,
  QrCode,
  Link as LinkIcon,
  Download,
  ShieldCheck,
  X,
  Check,
} from "lucide-react";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

const WhyChoose: React.FC = () => {
  const reasons = [
    {
      title: "Drag-and-Drop Editor & Templates",
      description:
        "Choose from dozens of free, professionally designed certificate templates or start from scratch. Our intuitive online designer lets you customize text, fonts, colors, and backgrounds easily.",
      icon: <Layout className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Automatic Bulk Generation",
      description:
        "Certopus is built for mass issuance. Upload a spreadsheet of names and emails, and in one click, the platform bulk-generates personalized PDFs for everyone.",
      icon: <Layers className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "QR Code Verification & Tracking",
      description:
        "Each issued certificate includes a secure QR code or link. Scanning this code instantly verifies authenticity, adding credibility to your credentials. Certopus also tracks delivery and views.",
      icon: <QrCode className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Integrations & Automation",
      description:
        "Connect Certopus to your favorite platforms. It integrates with LMS and webinar tools (Zoom, Canvas, Moodle, Thinkific, etc.) and automation apps (Zapier, Integrately) so certificates can be generated automatically.",
      icon: <LinkIcon className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Unlimited Uses & Outputs",
      description:
        "All certificates are free to create online and in print. You can download certificates as PDF files, merge them. Certopus provides a free certificate maker service with no hidden costs.",
      icon: <Download className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Secure & Verifiable",
      description:
        "Certopus uses bank-level security to ensure credentials cannot be altered or forged. Unlike basic design tools, our platform treats each certificate as a verifiable credential.",
      icon: <ShieldCheck className="w-8 h-8 text-[#FF6634]" />,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2
            className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold text-[#2c353d] mb-6`}
          >
            Free Certificate Generator -<br/> <span className="text-[#FF6634]">Features That Save Time</span>
          </h2>
          <p className="text-xl text-[#2c353d] max-w-3xl mx-auto leading-relaxed">
            Certopus provides powerful features that automate the entire workflow of generating, issuing,
            and tracking secure certificates for any occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center">
                  {reason.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#2c353d] mb-3">
                {reason.title}
              </h3>
              <p className="text-[#2c353d] text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="mt-20" data-aos="fade-up">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h3
                className={`${playfairDisplay.className} text-3xl md:text-4xl font-bold text-[#2c353d] mb-4`}
              >
                Why Certopus Is the Best Free Online Certificate Maker
              </h3>
              <p className="text-lg text-[#2c353d]">
                Unlike general design platforms, Certopus is built specifically for certificates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Traditional Tools */}
              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 shadow-sm">
                <h4 className="text-xl font-bold text-[#2c353d] mb-4 text-center">
                  General Design Tools
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Only designs single certificates
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    No automated bulk issuance
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Easy to alter or fake
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    No tracking or analytics
                  </li>
                </ul>
              </div>

              {/* VS */}
              <div className="flex items-center justify-center">
                <div className="bg-[#FF6634] text-white px-6 py-3 rounded-full font-bold text-2xl shadow-lg">
                  VS
                </div>
              </div>

              {/* Certopus */}
              <div className="bg-gradient-to-br from-[#FF6634] to-[#FF8A65] p-6 rounded-xl text-white shadow-lg">
                <h4 className="text-xl font-bold mb-4 text-center">
                  Certopus Certificate Maker
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">Automated bulk issuance</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">Verifiable QR codes</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">Secure & untamperable</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">LMS Integrations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
