import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";
import { GraduationCap, Briefcase, Trophy, Megaphone, CheckCircle2 } from "lucide-react";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"], 
  display: "swap", 
  weight: "600" 
});

const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "educators",
      title: "Educators & Trainers",
      icon: <GraduationCap className="w-5 h-5" />,
      content: {
        heading: "Award Course Completion",
        description: "Award course completion or skill-based certificates to students. Many educators use Certopus to generate beautiful, printable certificates without any cost.",
        features: [
          "Student achievement certificates",
          "Course completion certificates",
          "Automated grading integrations",
          "Bulk generation for cohorts"
        ],
        imageClass: "from-blue-100 to-blue-50"
      }
    },
    {
      id: "corporate",
      title: "Corporate & Professional",
      icon: <Briefcase className="w-5 h-5" />,
      content: {
        heading: "Official Credentials",
        description: "Issue official credentials (PMP, Six Sigma, IT support, data analytics, etc.) quickly. The platform is ideal for large courses and programs.",
        features: [
          "Professional certifications",
          "Employee training completion",
          "Compliance & safety badges",
          "Verifiable credentials"
        ],
        imageClass: "from-orange-100 to-orange-50"
      }
    },
    {
      id: "events",
      title: "Events & Recognition",
      icon: <Trophy className="w-5 h-5" />,
      content: {
        heading: "Achievement & Award Certificates",
        description: "Create achievement, appreciation, or award certificates for events, conferences, or in-house trainings.",
        features: [
          "Conference participation",
          "Employee of the month",
          "Workshop attendance",
          "Volunteer appreciation"
        ],
        imageClass: "from-green-100 to-green-50"
      }
    },
    {
      id: "marketing",
      title: "Marketing & Branding",
      icon: <Megaphone className="w-5 h-5" />,
      content: {
        heading: "Branded Certificates & More",
        description: "Generate flyer templates, business cards, or posters with matching style (Certopus even supports Canva-like design elements, logos, and background design).",
        features: [
          "Custom branded certificates",
          "Gift certificate templates",
          "Promotional materials",
          "Brand ambassador tracking"
        ],
        imageClass: "from-purple-100 to-purple-50"
      }
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold text-[#2c353d] mb-6`}>
            Free Certificate Maker That Grows from <span className="text-[#FF6634]">Classroom to Corporate</span>
          </h2>
          <p className="text-xl text-[#2c353d] max-w-3xl mx-auto leading-relaxed">
            Whether you’re a teacher recognizing student achievements or a business certifying project completions, Certopus has you covered.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Tabs Navigation */}
          <div className="lg:w-1/3 flex flex-col space-y-2" data-aos="fade-right">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 text-left ${
                  activeTab === index
                    ? "bg-white shadow-md border-l-4 border-[#FF6634] text-[#FF6634]"
                    : "hover:bg-white/60 text-gray-600 hover:text-gray-900 border-l-4 border-transparent"
                }`}
              >
                <div className={`p-2 rounded-lg ${activeTab === index ? "bg-orange-50 text-[#FF6634]" : "bg-gray-100"}`}>
                  {tab.icon}
                </div>
                <span className="font-semibold text-lg">{tab.title}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:w-2/3" data-aos="fade-left">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-gray-100 h-full relative overflow-hidden">
              {/* Background Decoration */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${tabs[activeTab].content.imageClass} opacity-20 rounded-bl-full -z-10 transition-colors duration-500`}></div>
              
              <div className="relative z-10 transition-all duration-300 animate-fadeIn">
                <h3 className={`${playfairDisplay.className} text-3xl font-bold text-gray-900 mb-4`}>
                  {tabs[activeTab].content.heading}
                </h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {tabs[activeTab].content.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tabs[activeTab].content.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#FF6634] flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;