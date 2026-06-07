import React from "react";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

export default function WhyChooseDigitalSignature() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <h1
          className={`${playfairDisplay.className} text-4xl font-bold font-playfair text-center mb-8`}
        >
          Why Choose a{" "}
          <span style={{ color: "#FF6634" }}>Digital Signature</span> for
          Certificates and Documents?
        </h1>

        {/* Content */}
        <p className="text-lg text-gray-700 leading-relaxed text-center mb-12">
          Certificates often represent achievements, milestones, and
          professional recognition. A digital signature adds authenticity and
          ensures security and a professional touch. Whether you're issuing
          course completion certificates, awards, or event recognitions, a
          digital signature makes the process seamless and efficient.
        </p>

        {/* Table Section */}
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <h2 className="text-2xl font-semibold text-center text-gray-900 py-6">
            Digital Signing vs. Traditional Printing/Signing
          </h2>
          <table className="w-full border-collapse text-left text-gray-700">
            <thead>
              <tr className="bg-white border-b text-gray-900">
                <th className="p-4 font-semibold">Feature</th>
                <th className="p-4 font-semibold">Certopus Digital Signing</th>
                <th className="p-4 font-semibold">
                  Traditional Printing/Signing
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">Cost</td>
                <td className="p-4">Free</td>
                <td className="p-4">Printing Cost Apply</td>
              </tr>
              <tr className="bg-[#EBF8FF] border-b">
                <td className="p-4">Time to Complete Signing</td>
                <td className="p-4">Less than a minute</td>
                <td className="p-4">Hours or days</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Environmentally Friendly</td>
                <td className="p-4">✔️</td>
                <td className="p-4">✖️</td>
              </tr>
              <tr className="bg-[#EBF8FF] border-b">
                <td className="p-4">Provides Permanent Digital Record</td>
                <td className="p-4">✔️</td>
                <td className="p-4">✖️</td>
              </tr>
              <tr>
                <td className="p-4">Valid for Legal Purposes</td>
                <td className="p-4">✔️</td>
                <td className="p-4">✔️</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
