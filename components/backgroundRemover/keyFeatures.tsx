import React from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

export default function KeyFeatures() {
  const features = [
    {
      title: "Easy to Use",
      description:
        "Simply upload your signature, and our Signature Transparency Tool will erase the background in seconds.",
    },
    {
      title: "High-Quality Output",
      description:
        "Create professional digital signatures for certificates, badges, and documents with perfect clarity and precision.",
    },
    {
      title: "Versatile Applications",
      description:
        "Design custom certificates with our Certificate Design Tool. Create professional badges with our Custom Badge Creator. Use our Signature Image Editor for advanced signature editing options.",
    },
    {
      title: "Free and Instant Results",
      description:
        "Enjoy Background Remover Free features without any charges.",
    },
    {
      title: "Automatic Background Removal",
      description:
        "Our tool automatically detects and removes backgrounds from your signature, saving you time and effort.",
    },
    {
      title: "Secure and Private",
      description:
        "Your uploaded signatures are processed on the client side with no data stored on our servers, ensuring complete privacy and security.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#072056] py-12 px-4 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <h1
        className={`${playfairDisplay.className} text-3xl font-bold text-center text-white mb-16`}
      >
        Features of Our Online Signature Background Remover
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
