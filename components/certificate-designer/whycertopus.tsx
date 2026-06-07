import React from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

export default function WhyChooseCertopus() {
  return (
    <div className="         bg-[#EBF8FF] py-12 px-6 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <h1
          className={`${playfairDisplay.className} text-4xl font-bold text-center mb-8`}
        >
          Why Choose <span style={{ color: "#FF6634" }}>Certopus</span> for
          Certificate Designing?
        </h1>

        {/* Content */}
        <p className="text-lg text-gray-700 leading-relaxed text-center mb-12">
          Certopus provides an intuitive platform to design professional and
          customizable certificates with ease. Whether for events, courses, or
          achievements, our tools ensure efficiency and quality.
        </p>

        {/* Feature List */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <ul className="space-y-4 text-lg text-gray-800">
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">1.</span>
              <strong>Free Certificate Designer: </strong>&nbsp; Create
              attractive certificates at no cost.
            </li>
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">2.</span>
              <strong>Customizable Templates: </strong>&nbsp; Access a library
              of professional templates.
            </li>
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">3.</span>
              <strong>User-Friendly Interface: </strong>&nbsp; No design skills
              required, simple and efficient.
            </li>
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">4.</span>
              <strong>High-Quality Output: </strong>&nbsp; Download certificates
              in print and digital formats.
            </li>
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">5.</span>
              <strong>Multi-Functional Tool: </strong>&nbsp; Includes a Free
              Signature Background Remover.
            </li>
            <li className="flex items-start">
              <span className="text-[#FF6634] font-semibold mr-2">6.</span>
              <strong>AI-Powered Accuracy: </strong>&nbsp; Insert precise and
              professional design elements easily.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
