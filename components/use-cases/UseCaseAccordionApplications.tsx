import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "next-i18next";
import type { UseCaseApplication } from "@/lib/use-case-data";

interface UseCaseApplicationsProps {
  applications: UseCaseApplication[];
  applicationsHeading?: string;
}

// Convert a paragraph string into simple bullet points
function textToBullets(text: string) {
  return text
    .split(/\.\s+/)
    .filter((s) => s.length > 5)
    .map((s) => (s.endsWith(".") ? s : s + "."));
}

export default function UseCaseAccordionApplications({
  applications,
  applicationsHeading,
}: UseCaseApplicationsProps) {
  const { t } = useTranslation(["home"]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const images = [
    "https://website-media.deel.com/hiring_Outcomes_de2291d85b.png",
    "https://website-media.deel.com/Hire_who_you_want_338829057f.png",
    "https://website-media.deel.com/Onboard_in_one_place_9ffd08fc19.png",
    "https://website-media.deel.com/Ship_on_time_everywhere_d8ddf070cb.png",
  ];

  return (
    <section className="bg-white w-full py-16 px-4 sm:px-8 lg:px-16 lg:py-24">
      <div className="w-full max-w-[1312px] mx-auto flex flex-col items-center gap-8 lg:gap-12">
        {/* Header */}
        <div className="w-full max-w-[667px] mx-auto flex flex-col gap-3 sm:gap-4 md:gap-6 text-center">
          <p className="m-0 text-[#011E53] text-[12px] uppercase font-bold tracking-[0.1em] text-center opacity-80">
            {t("whereFits", { defaultValue: "Where Certopus Fits" })}
          </p>
          <h2 className="text-balance m-0 font-playfair text-[#011E53] text-[32px] sm:text-[40px] lg:text-[44px] font-bold leading-tight max-w-[850px] mx-auto">
            {applicationsHeading || t("chooseApplicationModel", { defaultValue: "Choose the right application model for you" })}
          </h2>
        </div>

        <div className="w-full">
          {/* ======================= */}
          {/* DESKTOP TABS (> md view) */}
          {/* ======================= */}
          <div className="hidden md:flex flex-col w-full gap-8">
            {/* Tab List */}
            <div className="w-full border-b border-gray-200 overflow-x-auto no-scrollbar">
              <div className="flex w-max mx-auto sm:w-full sm:justify-center gap-6 px-2" role="tablist">
                {applications.map((app, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      role="tab"
                      aria-selected={isActive}
                      className={`pb-4 px-2 sm:px-4 text-[16px] leading-[1.7] font-semibold whitespace-nowrap transition-all duration-200 border-b-[3px] ${
                        isActive
                          ? "text-[#011E53] border-[#011E53] opacity-100"
                          : "text-gray-500 border-transparent opacity-70 hover:opacity-100 hover:text-[#011E53]"
                      }`}
                    >
                      {app.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Content Pane */}
            <div className="w-full mt-4">
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
                {/* Left Content Box */}
                <div className="flex flex-col items-center lg:items-start justify-center w-full lg:w-[45%] lg:max-w-[528px] bg-[#FAFAFA] border border-gray-100 rounded-lg p-8 sm:p-10 lg:p-12 flex-shrink-0 shadow-sm">
                  <div className="w-full flex flex-col gap-6 max-w-[400px]">
                    <div className="w-full flex flex-col gap-3">
                      <h5 className="text-balance m-0 text-[20px] sm:text-[22px] font-semibold leading-snug text-[#011E53]">
                        {applications[activeIndex].title} - {applications[activeIndex].humanLabel}
                      </h5>
                      <div className="text-gray-600 mt-2">
                        {(() => {
                          const rb = textToBullets(applications[activeIndex].description);
                          if (rb.length > 1) {
                            return (
                              <ul className="list-disc pl-5 flex flex-col gap-3 text-[16px] leading-[1.5] text-gray-600">
                                {rb.map((bullet, i) => <li key={i}>{bullet}</li>)}
                              </ul>
                            );
                          } else {
                            return (
                              <p className="text-[16px] leading-[1.5] text-gray-600">
                                {applications[activeIndex].description}
                              </p>
                            );
                          }
                        })()}
                      </div>
                    </div>
                    <div className="mt-4 w-full flex">
                      <Link href="https://cal.com/vraj-certopus/30min" className="w-full sm:w-auto">
                        <Button
                          variant="default"
                          className="bg-[#011E53] hover:bg-[#0A2E6B] text-white font-medium text-[16px] h-[48px] px-8 rounded-md w-full sm:w-auto shadow-sm transition-colors"
                        >
                          {t("bookDemo30", { defaultValue: "Book a free 30-minute demo" })}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Image Box */}
                <div className="w-full lg:w-[55%] flex items-center justify-center overflow-hidden rounded-md bg-white lg:bg-transparent min-h-[300px] sm:min-h-[400px]">
                  <Image
                    key={activeIndex} 
                    alt={applications[activeIndex].title}
                    width={1504}
                    height={1040}
                    className="object-contain w-full h-full max-h-[400px] lg:max-h-[500px] animate-in fade-in duration-500"
                    src={images[activeIndex % images.length]}
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ======================= */}
          {/* MOBILE ACCORDION (< md view) */}
          {/* ======================= */}
          <div className="flex md:hidden flex-col w-full">
            {applications.map((app, index) => {
              const isExpanded = expandedIndex === index;
              const imgUrl = images[index % images.length];
              return (
                <div key={index} className="w-full bg-transparent p-0 m-0">
                  {/* Accordion Summary */}
                  <div
                    className={`w-full group text-left p-0 border-b cursor-pointer flex justify-between items-center transition-colors ${
                      isExpanded
                        ? "border-b-[4px] border-[#011E53]"
                        : "border-b border-gray-200"
                    }`}
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? -1 : index)
                    }
                    tabIndex={0}
                    role="button"
                    aria-expanded={isExpanded}
                  >
                    <div className="my-4 flex items-center">
                      <span
                        className={`text-[16px] font-semibold leading-[1.7] transition-opacity duration-200 ${
                          isExpanded
                            ? "opacity-100 text-[#011E53]"
                            : "opacity-60 text-[#1C2024] group-hover:opacity-80"
                        }`}
                      >
                        {app.title}
                      </span>
                    </div>
                    <div
                      className={`transition-transform duration-300 w-5 h-5 flex items-center justify-center ${
                        isExpanded
                          ? "rotate-180 text-[#011E53] opacity-100"
                          : "text-[#1C2024] opacity-50"
                      }`}
                    >
                      <ChevronDown className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Accordion Details */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="flex flex-col w-full gap-6 justify-between pt-6 pb-4">
                      {/* Top Col: Text */}
                      <div className="w-full flex flex-col gap-6">
                        <div className="w-full flex flex-col gap-2">
                          <h5 className="text-balance m-0 text-[18px] font-semibold leading-[1.3] text-[#011E53]">
                            {app.title} - {app.humanLabel}
                          </h5>
                          <div className="text-gray-600 mt-2">
                            {(() => {
                              const rb = textToBullets(app.description);
                              if (rb.length > 1) {
                                return (
                                  <ul className="list-disc pl-5 flex flex-col gap-3 text-[16px] leading-[1.5] text-gray-600">
                                    {rb.map((bullet, i) => <li key={i}>{bullet}</li>)}
                                  </ul>
                                );
                              } else {
                                return (
                                  <p className="text-[16px] leading-[1.5] text-gray-600">
                                    {app.description}
                                  </p>
                                );
                              }
                            })()}
                          </div>
                        </div>
                        <div className="mt-2">
                          <Link href="https://cal.com/vraj-certopus/30min">
                            <Button
                              variant="default"
                              className="bg-[#011E53] hover:bg-[#0A2E6B] text-white font-medium text-[16px] h-[48px] px-6 rounded-md w-full shadow-sm"
                            >
                              {t("bookDemo30", { defaultValue: "Book a free 30-minute demo" })}
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Bottom Col: Image */}
                      <div className="flex items-start w-full overflow-hidden rounded-md mt-4">
                        <Image
                          alt={app.title}
                          width={1504}
                          height={1040}
                          className="object-contain w-full h-auto max-h-[300px]"
                          src={imgUrl}
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
