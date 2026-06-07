import React from "react";
import { Playfair_Display } from "next/font/google";
import {
  DollarSign,
  Zap,
  Layout,
  MousePointer2,
  Award,
  FileText,
  Eye,
  Cloud,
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
      title: "100% Free Forever",
      description:
        "No hidden fees, no subscriptions, no watermarks. Create unlimited badges completely free.",
      icon: <DollarSign className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "No Registration Required",
      description:
        "Start designing immediately without creating accounts or providing personal information.",
      icon: <Zap className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Professional Templates",
      description:
        "Choose from dozens of beautifully designed templates for every occasion and industry.",
      icon: <Layout className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Drag & Drop Simplicity",
      description:
        "Intuitive interface that anyone can use, regardless of design experience or technical skills.",
      icon: <MousePointer2 className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "High-Quality Output",
      description:
        "Download your badges in high resolution, perfect for both printing and digital use.",
      icon: <Award className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Multiple Format Support",
      description:
        "Export your badges in various formats including PNG, JPG, PDF, and SVG for any use case.",
      icon: <FileText className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Real-Time Preview",
      description:
        "See your changes instantly as you design, ensuring your badge looks perfect before downloading.",
      icon: <Eye className="w-8 h-8 text-[#FF6634]" />,
    },
    {
      title: "Cloud-Based Platform",
      description:
        "Access your badge maker from any device, anywhere. Your designs are automatically saved.",
      icon: <Cloud className="w-8 h-8 text-[#FF6634]" />,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2
            className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold text-[#2c353d] mb-6`}
          >
            Why Choose <span className="text-[#FF6634]">Certopus</span> Badge
            Maker?
          </h2>
          <p className="text-xl text-[#2c353d] max-w-3xl mx-auto leading-relaxed">
            Certopus makes it effortless to create professional name tags and ID
            badges online for conferences, schools, businesses, and virtual
            events. Whether you're a student, educator, HR manager, or event
            organizer, our drag-and-drop badge designer tool is built to suit
            everyone's needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                Certopus vs. Traditional Design Tools
              </h3>
              <p className="text-lg text-[#2c353d]">
                See why Certopus is the better choice for badge creation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Traditional Tools */}
              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 shadow-sm">
                <h4 className="text-xl font-bold text-[#2c353d] mb-4 text-center">
                  Traditional Design Tools
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Expensive software licenses
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Steep learning curve
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Complex interface
                  </li>
                  <li className="flex items-center text-[#2c353d]">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    Time-consuming setup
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
                  Certopus Badge Maker
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">100% free forever</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">No learning required</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">Intuitive drag & drop</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">Instant results</span>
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
