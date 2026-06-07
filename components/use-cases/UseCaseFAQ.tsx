import React from "react";
import type { UseCaseFAQ as FAQType } from "@/lib/use-case-data";
import GlobalFAQ from "../global/GlobalFAQ";

interface UseCaseFAQProps {
  faqs: FAQType[];
  industry: string;
}

export default function UseCaseFAQ({ faqs, industry }: UseCaseFAQProps) {
  if (!faqs || faqs.length === 0) return null;

  // Format exactly to the expected GlobalFAQ shape
  const mappedFaqs = faqs.map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  return (
    <div className="bg-white">
      <GlobalFAQ faqs={mappedFaqs} title="Frequently Asked Questions" />
    </div>
  );
}
