import React from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

export default function WhyTransparentSignaturesMatter() {
  return (
    <div className="min-h-screen bg-[#EBF8FF] py-12 px-6 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto text-center">
        {/* Section Heading */}
        <h1
          className={`${playfairDisplay.className} text-2xl sm:text-3xl lg:text-4xl font-bold mb-8`}
        >
          Why Transparent{" "}
          <span style={{ color: "#FF6634" }}>Signatures Matter</span>
        </h1>

        {/* Content */}
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
          Creating transparent digital signatures helps in:
        </p>

        {/* Unordered List Section */}
        <ul className="list-inside list-disc text-base sm:text-lg text-gray-700 mb-12 space-y-4 sm:space-y-6">
          <div className="sm:pl-20 lg:pl-40">
            <li className="flex items-start">
              <span className="mr-2 text-[#072056]">✔️</span>
              <span>
                Enhancing the appearance of certificates, badges, and documents.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-[#072056]">✔️</span>
              <span>Ensuring professionalism in official communication.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-[#072056]">✔️</span>
              <span>
                Saving time with a reliable and easy-to-use background remover.
              </span>
            </li>
          </div>
        </ul>

        {/* Benefits Section */}
        <h2
          className={`${playfairDisplay.className} text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-8`}
        >
          Benefits of Using Certopus
        </h2>

        {/* Benefits Table */}
        <div className="pb-12">
          <div className="overflow-x-auto bg-white shadow-md rounded-lg">
            <table className="w-full border-collapse text-left text-sm sm:text-base text-gray-700">
              <thead>
                <tr className="bg-[#072056] border-b text-white">
                  <th className="p-4 sm:p-6 font-semibold text-left">
                    BENEFITS
                  </th>
                  <th className="p-4 sm:p-6 font-semibold text-left">
                    DESCRIPTION
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">
                    Free Signature Background Remover
                  </td>
                  <td className="p-4 sm:p-6">
                    Remove background from images at no cost.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">
                    High-Quality Transparent Output
                  </td>
                  <td className="p-4 sm:p-6">
                    Ensure your signature is clear and professional.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">Multi-Purpose Tool</td>
                  <td className="p-4 sm:p-6">
                    Use it for certificates, badges, and digital branding.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">Mobile Friendly</td>
                  <td className="p-4 sm:p-6">
                    Access the tool across all devices.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">Instant Downloads</td>
                  <td className="p-4 sm:p-6">
                    Download transparent signatures instantly.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">Custom Design Option</td>
                  <td className="p-4 sm:p-6">
                    Leverage tools for certificate and badge designs.
                  </td>
                </tr>
                <tr className="border-b bg-white">
                  <td className="p-4 sm:p-6">User-Friendly Interface</td>
                  <td className="p-4 sm:p-6">
                    Remove background easily with an easy-to-use interface.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
