import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { 
  Building2, 
  GraduationCap, 
  Users, 
  Video, 
  CheckCircle, 
  Megaphone,
  Clock,
  Palette,
  Image,
  Monitor
} from "lucide-react";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"], 
  display: "swap", 
  weight: "600" 
});

const UseCases: React.FC = () => {
  const useCases = [
    {
      title: "Corporate Staff ID Badges",
      description: "Create professional employee identification badges with company branding, employee photos, and role information.",
      icon: <Building2 className="w-12 h-12 text-[#FF6634]" />,
      features: ["Employee photos", "Company branding", "Role/department info", "Security features"]
    },
    {
      title: "Student or School ID Cards",
      description: "Design student identification cards for schools, universities, and educational institutions with academic year details.",
      icon: <GraduationCap className="w-12 h-12 text-[#FF6634]" />,
      features: ["Student photos", "Academic year", "Institution logo", "Grade/class info"]
    },
    {
      title: "Conference Name Tags",
      description: "Professional conference badges for attendees, speakers, sponsors, and organizers with event branding and networking info.",
      icon: <Users className="w-12 h-12 text-[#FF6634]" />,
      features: ["Event branding", "Speaker/attendee type", "Company/title", "Networking QR codes"]
    },
    {
      title: "Digital Badges for Online Meetings",
      description: "Virtual event badges for webinars, online conferences, and digital meetings with custom backgrounds and branding.",
      icon: <Video className="w-12 h-12 text-[#FF6634]" />,
      features: ["Virtual backgrounds", "Online event info", "Social media handles", "Video call ready"]
    },
    {
      title: "Volunteer, Guest, or Media Passes",
      description: "Special access badges for volunteers, VIP guests, media personnel, and other event stakeholders with access levels.",
      icon: <CheckCircle className="w-12 h-12 text-[#FF6634]" />,
      features: ["Access levels", "Special privileges", "Contact information", "Event duration"]
    },
    {
      title: "Custom Badges for Webinars & Virtual Events",
      description: "Professional digital badges for online events, workshops, training sessions, and virtual networking events.",
      icon: <Megaphone className="w-12 h-12 text-[#FF6634]" />,
      features: ["Webinar branding", "Session details", "Presenter info", "Digital certificates"]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold text-[#2c353d] mb-6`}>
            Use Cases: Who Can Use This <span className="text-[#FF6634]">Custom Badge Creator</span>?
          </h2>
          <p className="text-xl text-[#2c353d] max-w-3xl mx-auto leading-relaxed">
            Our badge maker is perfect for any organization or individual who needs professional identification badges. 
            Here are some popular use cases:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="flex items-center mb-6">
                <div className="flex-shrink-0 mr-4">
                  {useCase.icon}
                </div>
                <h3 className="text-xl font-bold text-[#2c353d]">
                  {useCase.title}
                </h3>
              </div>
              
              <p className="text-[#2c353d] mb-6 leading-relaxed">
                {useCase.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#2c353d] mb-3">Perfect for:</h4>
                <ul className="space-y-2">
                  {useCase.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-[#2c353d]">
                      <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-20" data-aos="fade-up">
          <div className="bg-gradient-to-r from-[#2C353D] to-[#3a4651] rounded-2xl p-8 md:p-12 text-white shadow-lg border border-gray-200">
            <div className="text-center mb-8">
              <h3 className={`${playfairDisplay.className} text-3xl md:text-4xl font-bold mb-4 text-white`}>
                Benefits of Using Certopus Badge Design Tool
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF6634] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">Save Time and Money</h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Avoid costly design software or hiring a designer. Available 24/7.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF6634] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">Unlimited Customization</h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Control fonts, shapes, images, icons, and layouts with total creative freedom.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF6634] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">Add Photos & Logos</h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Personalize each badge with images, signatures, or branding.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF6634] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-white">Works Anywhere</h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Compatible with any browser, mobile, desktop, and tablet devices.
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Link
                href="https://design.certopus.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-[#FF6634] hover:bg-[#e55529] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300 shadow-lg">
                  Start Creating Badges Now →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
