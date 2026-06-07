import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import { 
  Monitor, 
  Layout, 
  ImagePlus, 
  Palette, 
  Eye, 
  Download 
} from "lucide-react";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"], 
  display: "swap", 
  weight: "600" 
});

const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: "1",
      title: "Visit the Certopus Free Badge Designer Tool",
      description: "Open your browser and navigate to our badge designer. No downloads or installations required.",
      icon: <Monitor className="w-6 h-6" />
    },
    {
      step: "2",
      title: "Select a Template or Start from Scratch",
      description: "Choose from our pre-designed templates or create your own unique design with our blank canvas.",
      icon: <Layout className="w-6 h-6" />
    },
    {
      step: "3",
      title: "Add Text, Photos, and Logos",
      description: "Customize your badge with event names, company info, role titles, and upload photos or logos easily.",
      icon: <ImagePlus className="w-6 h-6" />
    },
    {
      step: "4",
      title: "Customize Design Elements",
      description: "Adjust fonts, colors, icons, and layouts to perfectly match your brand or event theme.",
      icon: <Palette className="w-6 h-6" />
    },
    {
      step: "5",
      title: "Preview in Real Time",
      description: "See your changes instantly as you design. Make adjustments until your badge looks perfect.",
      icon: <Eye className="w-6 h-6" />
    },
    {
      step: "6",
      title: "Download Your Badge",
      description: "Hit download and your high-quality digital ID badge is ready for printing or digital use!",
      icon: <Download className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold text-[#2c353d] mb-6`}>
            How to Create a <span className="text-[#FF6634]">Badge Online</span>
          </h2>
          <p className="text-xl text-[#2c353d] max-w-3xl mx-auto leading-relaxed">
            Using our printable name tag maker is super simple and fast. Here's how you can create professional badges in just 6 easy steps:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 h-full hover:shadow-sm">
                {/* Step Number */}
                <div className="flex items-center mb-6">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                    <span className="text-sm font-semibold text-gray-600">{step.step}</span>
                  </div>
                  <div className="flex-1 h-px bg-gray-100"></div>
                </div>
                
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-[#FF6634] transition-colors duration-300">
                    <div className="text-gray-600 group-hover:text-white transition-colors duration-300">
                      {step.icon}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {/* Minimal Connector */}
              {index < steps.length - 1 && index % 3 !== 2 && (
                <div className="hidden lg:block absolute top-16 -right-4 w-8 h-px bg-gray-200 z-10">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-1 bg-gray-300 rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center" data-aos="fade-up">
          <div className="bg-gray-50 rounded-3xl p-12 border border-gray-100">
            <div className="max-w-2xl mx-auto">
              <h3 className={`${playfairDisplay.className} text-2xl font-semibold text-gray-900 mb-4`}>
                Ready to Create Your Badge?
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Start designing professional badges in seconds with our free online tool.
              </p>
              <Link
                href="https://design.certopus.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-xl text-sm font-medium transition-colors duration-300 inline-flex items-center">
                  Start Creating Now
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
