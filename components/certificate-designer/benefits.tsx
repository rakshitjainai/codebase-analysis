"use client";

import { motion } from "framer-motion";

const benefits = [
  {
    title: "Use Existing Templates",
    description: "Save time by utilizing our pre-designed templates.",
    icon: "⚡",
  },
  {
    title: "High-Resolution Downloads",
    description: "Ensure expert quality output with high-resolution downloads.",
    icon: "🎯",
  },
  {
    title: "Include Personal Details",
    description:
      "Add personal touches like transparent signatures to your certificates.",
    icon: "✍️",
  },
  {
    title: "Free & Easy-to-Use",
    description:
      "Enjoy a free and user-friendly certificate design experience.",
    icon: "🎨",
  },
  {
    title: "Additional Modification Tools",
    description:
      "Access other tools like the Background Remover for more customization options.",
    icon: "🛠️",
  },
  {
    title: "AI-Powered Accuracy",
    description:
      "Benefit from AI-driven precision in your certificate designs.",
    icon: "🤖",
  },
];

const BenefitCard = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
    >
      <div className="relative z-10">
        <span className="mb-4 block text-4xl" role="img" aria-hidden="true">
          {icon}
        </span>
        <h3 className="mb-3 text-xl font-semibold text-black group-hover:text-[#FF6634] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600">{description}</p>
      </div>
      <div
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#FF6634]/0 to-[#FF6634]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    </motion.article>
  );
};

export default function CertopusBenefits() {
  return (
    <section className="w-full bg-[#072056] py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2
            className="mb-4 text-3xl font-bold md:text-4xl font-playfair text text-white"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Benefits of Using <span className="text-[#FF6634]">Certopus'</span>{" "}
            Free Certificate Designer
          </h2>
          <p className="mx-auto max-w-2xl text-gray-200">
            Create professional certificates effortlessly with our powerful and
            user-friendly design tools
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              index={index}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
