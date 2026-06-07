import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], display: "swap", weight: "700" });

export interface FAQItem {
  question: string;
  answer: React.ReactNode;
  answerText?: string;
}

interface GlobalFAQProps {
  title?: string;
  faqs: FAQItem[];
  containerClassName?: string;
}

export default function GlobalFAQ({ title = "FAQ", faqs, containerClassName = "py-16 md:py-24" }: GlobalFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  // JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: typeof f.question === 'string' ? f.question : f.question, 
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answerText 
              ? f.answerText 
              : (typeof f.answer === "string" ? f.answer : "Please see our website for full details."),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className={`mx-auto w-full max-w-screen-2xl px-4 md:px-8 lg:px-12 xl:px-16 ${containerClassName}`}>
        <h2 className={`${playfairDisplay.className} text-[#011E53] text-[32px] md:text-[45px] font-bold leading-tight`}>
          {title}
        </h2>
        <div className="mt-8 md:mt-12">
          <div className="border-b border-[#011E53]/20 border-t" data-orientation="vertical">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div 
                  key={i} 
                  data-state={isOpen ? "open" : "closed"} 
                  data-orientation="vertical" 
                  className="border-t border-[#011E53]/20 first:border-t-0"
                >
                  <h3 data-orientation="vertical" data-state={isOpen ? "open" : "closed"} className="flex">
                    <button 
                      type="button" 
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen} 
                      data-state={isOpen ? "open" : "closed"} 
                      data-orientation="vertical" 
                      className={`flex flex-1 items-center justify-between text-balance px-0 py-6 text-start text-[#011E53] transition-all hover:opacity-80 ${isOpen ? "[&>div>svg]:rotate-180" : ""}`}
                    >
                      <span className="text-[18px] md:text-[20px] font-semibold pr-8 leading-snug">
                        {faq.question}
                      </span>
                      <div className="rounded-lg p-2 border border-[#011E53]/20 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" className="box-content block size-5 shrink-0 transition-transform duration-300">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>
                    </button>
                  </h3>
                  <div 
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div 
                      data-state={isOpen ? "open" : "closed"} 
                      data-orientation="vertical" 
                      className="overflow-hidden text-gray-600"
                    >
                      <div className="max-w-full space-y-4 text-balance pb-6 pt-0 lg:max-w-[70%] text-[16px] md:text-[18px] leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
