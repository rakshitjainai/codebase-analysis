import React from "react";
import GlobalFAQ from "../global/GlobalFAQ";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: "Is Certopus a free badge maker?",
      answer: "Yes, it's 100% free. No hidden fees, no subscriptions, no watermarks. You can create unlimited badges without any charges and download them in high quality."
    },
    {
      question: "Can I use Certopus without graphic design experience?",
      answer: "Absolutely. Our drag-and-drop badge designer is made for beginners, students, professionals-anyone. The intuitive interface requires no design skills or technical knowledge."
    },
    {
      question: "Are the badges printable?",
      answer: "Yes! You can download high-resolution badge files perfect for both printing and digital use. We support multiple formats including PNG, JPG, PDF, and SVG."
    },
    {
      question: "Do I need to register to use the badge maker?",
      answer: "No registration needed. Just visit our badge maker, design your badge, and download it immediately. No account creation or personal information required."
    },
    {
      question: "Can I use Certopus for business or event badges?",
      answer: "Yes! Certopus is trusted by HR teams, educators, freelancers, and event organizers to create custom digital ID badges and name tags for various professional purposes."
    },
    {
      question: "What types of badges can I create?",
      answer: "You can create employee ID badges, student cards, conference name tags, event passes, visitor badges, volunteer badges, media passes, and more. Our templates cover all common use cases."
    },
    {
      question: "Can I add photos and logos to my badges?",
      answer: "Yes! Our badge maker supports photo uploads. You can add company logos, employee photos, event branding, signatures, and other images to personalize your badges."
    },
    {
      question: "What file formats can I download?",
      answer: "You can download your badges in various formats including PNG (transparent background), JPG, PDF (print-ready), and SVG (scalable vector format) depending on your needs."
    },
    {
      question: "Is my data secure when using the badge maker?",
      answer: "Yes, we prioritize your privacy and security. All uploads are processed securely, and we don't store your personal information or badge designs permanently on our servers."
    },
    {
      question: "Can I create badges on mobile devices?",
      answer: "Yes! Our badge maker is fully responsive and works on desktop computers, tablets, and smartphones. Design badges on any device with a web browser."
    }
  ];

  return (
    <div className="bg-white">
      <GlobalFAQ faqs={faqs} title="Frequently Asked Questions (FAQs)" containerClassName="py-20" />
    </div>
  );
};

export default FAQ;
