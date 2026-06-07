import React from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

export default function CertificateDesignerFeatures() {
  const features = [
    {
      title: "Suitable Templates",
      description:
        "Choose from a wide range of professionally designed certificate templates, including Academic Certificates, Employee Awards, Event Appreciation Certificates, Participation Certificates, and Custom Badges.",
    },
    {
      title: "Include Clear Signatures",
      description:
        "Easily add expert signatures with our Free Signature Background Remover, ensuring a clean and professional look.",
    },
    {
      title: "Drag-and-Drop Editor",
      description:
        "Effortlessly design certificates using an intuitive drag-and-drop interface. Add text, logos, and elements with ease.",
    },
    {
      title: "Immediate Downloads",
      description:
        "Save certificates in high-quality formats, suitable for both digital sharing and print distribution.",
    },
    {
      title: "Available Anywhere",
      description:
        "Access the Free Certificate Designer from any device, anytime, and create stunning certificates on the go.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#072056] py-12 px-4 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <h1
        className={`${playfairDisplay.className} text-3xl font-bold text-center text-white mb-16`}
      >
        Features of the Free Certificate Designer
      </h1>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="space-y-4 max-w-xs mx-auto text-center"
          >
            {/* Title Box */}
            <div className="bg-white shadow-md rounded-lg px-6 py-5">
              <h3 className="text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>
            </div>
            {/* Description */}
            <p className="text-gray-200 text-lg">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
