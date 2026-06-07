import React from "react";
import GlobalFAQ from "../global/GlobalFAQ";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: "How can I make a certificate online for free?",
      answer: "You can make a certificate online for free using Certopus. It’s a free online certificate maker that lets you choose a template, customize the text and design, and download a printable certificate as a PDF without installing any software."
    },
    {
      question: "What is the best free certificate maker?",
      answer: "The best free certificate maker is one that allows customization, bulk generation, and printable downloads. Certopus offers free certificate templates, an online editor, and automatic certificate generation, making it suitable for schools, courses, and businesses."
    },
    {
      question: "Are free online certificate makers safe?",
      answer: "A reliable certificate maker should provide secure links and verification. Certopus uses unique certificate IDs and QR codes to prevent tampering and fake certificates."
    },
    {
      question: "How do I make a certificate without design skills?",
      answer: "You can use ready-made certificate templates and drag-and-drop tools. Certopus is built for beginners and does not require any design experience."
    },
    {
      question: "How can I make bulk certificates online?",
      answer: "You can make bulk certificates online by uploading a list of names and letting Certopus automatically generate individual certificates for each person in seconds."
    }
  ];

  return (
    <div className="bg-white">
      <GlobalFAQ faqs={faqs} title="Frequently Asked Questions" containerClassName="py-20" />
    </div>
  );
};

export default FAQ;