import React, { useState, useEffect } from "react";
import { useTranslation } from "next-i18next";
import GlobalFAQ from "../global/GlobalFAQ";

function Faq() {
  const [isMounted, setIsMounted] = useState(false);
  const { t } = useTranslation(["pricing"]);
  const faqContent = [
    {
      question: t("faq.q1"),
      answer: t("faq.a1"),
    },
    {
      question: t("faq.q2"),
      answer: t("faq.a2"),
    },
    {
      question: t("faq.q3"),
      answer: (
        <>
          {t("faq.a3-1")}
          <a className="text-[#011E53] underline ml-1" href="https://app.certopus.com">
            https://app.certopus.com
          </a>
          <span className="ml-1">{t("faq.a3-2")}</span>
        </>
      ),
      answerText: `${t("faq.a3-1")} https://app.certopus.com ${t("faq.a3-2")}`,
    },
    {
      question: t("faq.q4"),
      answer: t("faq.a4"),
    },
    {
      question: t("faq.q5"),
      answer: t("faq.a5"),
    },
    {
      question: t("faq.q6"),
      answer: t("faq.a6"),
    },
    {
      question: t("faq.q7"),
      answer: t("faq.a7"),
    },
    {
      question: t("faq.q8"),
      answer: (
        <>
          {t("faq.a8")}
          <br className="my-2" />
          <a className="text-[#011E53] underline" href="https://cal.com/vraj-certopus/30min">
            https://cal.com/vraj-certopus/30min
          </a>
        </>
      ),
      answerText: `${t("faq.a8")} https://cal.com/vraj-certopus/30min`,
    },
    {
      question: t("faq.q9"),
      answer: t("faq.a9"),
    },
    {
      question: t("faq.q10"),
      answer: t("faq.a10"),
    },
    {
      question: t("faq.q11"),
      answer: t("faq.a11"),
    },
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="w-full">
      <GlobalFAQ faqs={faqContent} title={t("faq.title")} />
    </div>
  );
}

export default Faq;
