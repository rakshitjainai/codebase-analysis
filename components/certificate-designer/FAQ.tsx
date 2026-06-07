import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqItems = [
    {
      question: "Is the certificate designer tool free to use?",
      answer:
        "Yes, our Free Certificate Designer is entirely free. You can create and download certificates without any charges.",
    },
    {
      question: "Can I add my own signature to the certificate?",
      answer:
        "Absolutely! Use our Free Signature Background Remover to upload your signature, remove the background, and integrate it seamlessly into your certificate.",
    },
    {
      question: "What types of certificates can I create?",
      answer:
        "You can design a variety of certificates, including academic awards, employee recognition, event participation, and more.",
    },
    {
      question: "Are the templates customizable?",
      answer:
        "Yes, all templates are fully customizable. You can edit text, change colors, add graphics, and more.",
    },
    {
      question: "Can I access the tool on mobile devices?",
      answer:
        "Yes, the Free Certificate Designer is optimized for all devices, including desktops, tablets, and smartphones.",
    },
    {
      question: "What file formats are supported for download?",
      answer:
        "You can download certificates in high-resolution formats such as PNG, PDF, and JPEG.",
    },
  ];

  return (
    <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2">
          <div className="max-w-xs">
            <h2
              className={`${playfairDisplay.className} text-3xl font-bold md:text-5xl md:leading-tight dark:text-white whitespace-nowrap`}
            >
              Frequently Asked <br />
              Questions
            </h2>
            <p className="mt-1 hidden md:block text-gray-600 dark:text-neutral-400 text-lg">
              Answers to the most frequently asked questions.
            </p>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="divide-y divide-gray-200 dark:divide-neutral-700">
            {faqItems.map((item, index) => (
              <div key={index} className="pt-6 pb-3">
                <button
                  className="group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-2xl font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-none focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="group-hover:text-[#FF6634]">
                    {item.question}
                  </span>
                  <svg
                    className={`shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {activeIndex === index && (
                  <div className="w-full mt-2">
                    <p className="text-gray-600 dark:text-neutral-400 text-lg">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
