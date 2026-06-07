import React from "react";
import GlobalFAQ from "../global/GlobalFAQ";

const FAQ = () => {
  const faqItems = [
    {
      question: "What is a digital certificate signature?",
      answer:
        "A digital certificate signature is an electronic signature specifically tailored for signing certificates. It ensures security, authenticity, and a professional finish.",
    },
    {
      question: "How can I create a signature for a certificate?",
      answer:
        "Simply use Certopus's signature generator. Create a signature using our signature maker, customize it, and download it.",
    },
    {
      question: "Can I use this tool for official certificates?",
      answer:
        "Yes, Certopus ensures your digital signatures comply with legal standards and are valid for official certificates like training, awards, and recognition documents.",
    },
    {
      question: "Is it free to create signatures for certificates?",
      answer:
        "Absolutely! Certopus offers a 100% free signature generator for certificates with no hidden costs.",
    },
    {
      question: "Are the generated signatures secure?",
      answer:
        "Yes, Certopus uses secure encryption methods to ensure that your digital signatures are safe and tamper-proof.",
    },
    {
      question: "Can I customize the signature style?",
      answer:
        "Of course! Certopus provides various customization options like font styles, sizes, colors, and formats to create a personalized signature.",
    },
    {
      question: "What file formats are supported for download?",
      answer: "You can download your digital signature in PNG.",
    },
    {
      question: "Is the tool user-friendly for non-technical users?",
      answer:
        "Absolutely! Certopus's signature generator is designed to be intuitive and easy to use, requiring no prior technical skills.",
    },
    {
      question: "Are the signatures legally binding?",
      answer:
        "Yes, the signatures generated through Certopus are legally compliant and valid for official use, ensuring trust and authenticity.",
    },
  ];

  return (
    <div className="bg-white">
      <GlobalFAQ faqs={faqItems} title="Frequently asked questions" containerClassName="py-10" />
    </div>
  );
};

export default FAQ;
