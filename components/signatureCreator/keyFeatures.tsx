import React from "react";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

export default function KeyFeatures() {
  const features = [
    {
      title: "Certificate-Specific Signature Styles",
      description:
        "Create clean, professional, or handwritten-style signatures that perfectly fit any type of certificate.",
    },
    {
      title: "Scanned Handwritten Signatures",
      description:
        "Add a personal touch to certificates by uploading your scanned signature or generating one digitally.",
    },
    {
      title: "Reusable Auto Signatures",
      description:
        "Save your favorite signature designs to reuse across multiple certificates.",
    },
    {
      title: "Customizable Fonts and Colors",
      description:
        "Stylize your signature with different fonts, sizes, and colors to match the theme of your certificate.",
    },
    {
      title: "Cloud-Based and Free",
      description:
        "No installations required-our tool is fully cloud-based and completely free to use.",
    },
    {
      title: "Privacy-Focused",
      description:
        "Your signature data and images are never stored on our servers. All signature-related actions are processed directly in your browser, ensuring complete privacy and preventing any external access.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#EBF8FF] py-12 px-4 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <h1
        className={`${playfairDisplay.className} text-3xl font-bold text-center text-gray-900 mb-16 font-playfair`}
      >
        Key Features of Certopus Certificate Signature Generator
      </h1>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="space-y-4 max-w-xs mx-auto text-center"
          >
            {/* Title Box */}
            <div className="bg-white shadow-md rounded-lg px-6 py-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>
            </div>
            {/* Description */}
            <p className="text-gray-600 text-lg">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
