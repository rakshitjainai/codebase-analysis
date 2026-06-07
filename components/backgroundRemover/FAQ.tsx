import React from "react";
import GlobalFAQ from "../global/GlobalFAQ";

const FAQ = () => {
  const faqItems = [
    {
      question: "Is the tool free?",
      answer:
        "Yes, our Free Signature Background Remover is completely free to use. You can remove backgrounds from your signature without any hidden charges.",
    },
    {
      question: "Can I use this tool for certificate design?",
      answer:
        "Absolutely! Our tool doubles as a Certificate Design Tool and is perfect for creating transparent signatures for certificates and awards.",
    },
    {
      question: "What file formats are supported?",
      answer:
        "You can upload signatures in popular formats like PNG, JPEG, and JPG, and download the output as a transparent PNG.",
    },
    {
      question: "Does it work on mobile devices?",
      answer:
        "Yes, our Online Signature Background Removal tool is mobile-friendly and works seamlessly across all devices.",
    },
    {
      question: "What makes Certopus unique?",
      answer:
        "Our AI-powered Signature Background Eraser delivers precise results quickly, ensuring your digital signatures maintain a professional appearance.",
    },
    {
      question:
        "Do I need to create an account to use the Free Signature Background Remover?",
      answer:
        "No, you can use the Free Signature Background Remover without creating an account. However, signing up will give you access to more features like certificate and badge design tools.",
    },
    {
      question: "Is there a limit to how many signatures I can process?",
      answer:
        "No, there are no limits! You can remove the background from as many signatures as you like, and it's completely free.",
    },
    {
      question: "What happens to my uploaded signature? Is it safe?",
      answer:
        "Yes, your images never leave your device. We use client-side processing to ensure your data is secure and private.",
    },
    {
      question: "Can I use this tool for non-signature images?",
      answer:
        "While the tool is designed for signatures, you can use it for other image types, provided the goal is to remove the background and create a transparent image.",
    },
    {
      question:
        "What other tools does Certopus offer besides the Signature Background Remover?",
      answer:
        "Certopus provides a suite of tools, including a Certificate Design Tool, Custom Badge Creator, and signature creator, to streamline your professional branding and design needs.",
    },
  ];

  return (
    <div className="bg-white">
      <GlobalFAQ faqs={faqItems} title="Frequently asked questions" containerClassName="py-10" />
    </div>
  );
};

export default FAQ;
