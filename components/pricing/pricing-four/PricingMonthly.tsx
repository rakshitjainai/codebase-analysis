import React, { useEffect, useState } from "react";
import { Slider } from "@mui/material";
import { useTranslation } from "next-i18next";
import { Price, PricingContentItem } from "../../../pages/types";

// Add interface definitions

interface PricingMonthlyProps {
  onSliderChange: (value: { [key: number]: Price }) => void;
  globalSliderIndex: number;
}

interface PricingCardProps {
  val: PricingContentItem;
  i: number;
  className?: string;
  style?: React.CSSProperties;
  sliderIndex: number;
  children?: React.ReactNode;
}

const PricingContent = [
  {
    packName: "Standard",
    packDetails: "Most Popular",
    bgColor: "#FC9D00",
    bgUrl: "url(/images/icon/tick-yellow.svg)",
    price: "19.00",
    durationNumber: "billed monthly",
    facility: "with rollover*",
    features: [
      "{limit} credentials per month",
      "QR codes for verification",
      "Verified issuer status",
      "W3C Verifiable Credentials",
      "Open Badges 2.0 & 3.0",
      "Credential wallet & mobile app",
      "Scheduled issuance & renewals",
      "Basic analytics & CSV export",
      "Role-based access",
      "Canva, Zoom & Microsoft integrations",
      "Live chat support"
    ],
    animationDelay: "100",
    activeClass: "",
    prices: [
      { text: "19.00", value: 0, limit: 50 },
      { text: "29.00", value: 1, limit: 100 },
      { text: "55.08", value: 2, limit: 250 },
      { text: "145.34", value: 3, limit: 1000 },
      { text: "236.11", value: 4, limit: 2000 },
      { text: "448.41", value: 5, limit: 5000 },
    ],
  },
  {
    packName: "Professional",
    packDetails: "Best Value",
    bgColor: "#E94862",
    bgUrl: "url(/images/icon/tick-pink.svg)",
    price: "74.99",
    durationNumber: "billed monthly",
    facility: "with rollover*",
    features: [
      "{limit} credentials per month",
      "Complete white labelling",
      "Custom SMTP & sender email",
      "Branded QR codes & wallets",
      "Advanced email editor",
      "LMS integration & learning pathways",
      "Advanced APIs & automation",
      "Domain hosting for all pages",
      "Advanced analytics & reports",
      "Unlimited events & seats",
      "Onboarding with setup session",
      "Premium customer support"
    ],
    animationDelay: "100",
    activeClass: "active most-popular",
    prices: [
      { text: "74.99", value: 0, limit: 50 },
      { text: "119.00", value: 1, limit: 100 },
      { text: "199.00", value: 2, limit: 250 },
      { text: "499.00", value: 3, limit: 1000 },
      { text: "869.00", value: 4, limit: 2000 },
      { text: "1799.00", value: 5, limit: 5000 },
    ],
  },
  {
    packName: "Enterprise",
    packDetails: "AI-tailored",
    bgColor: "#8F00FF",
    bgUrl: "url(/images/icon/tick-purple.svg)",
    price: "Custom",
    durationNumber: "",
    facility: "",
    features: [
      "SSO & SAML authentication",
      "Custom SLAs & uptime guarantee",
      "24/7 dedicated support",
      "Dedicated account manager",
      "Custom integration & onboarding",
      "Unlimited certificate volume",
      "On-premise deployment option",
      "Compliance & audit logs",
      "Custom AI model training",
      "Priority feature requests"
    ],
    animationDelay: "100",
    activeClass: "",
    buttonText: "Contact Sales",
    buttonLink: "https://bit.ly/3zeDfAr",
    prices: [],
  },
];

const PricingMonthly: React.FC<PricingMonthlyProps> = ({ onSliderChange, globalSliderIndex }) => {
  useEffect(() => {
    // Notify parent about initial prices
    const newValues = {
      0: PricingContent[0].prices[globalSliderIndex] as Price,
      1: PricingContent[1].prices[globalSliderIndex] as Price,
    };
    onSliderChange(newValues);
  }, [onSliderChange, globalSliderIndex]);

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-3 lg:gap-y-8 w-full max-w-screen-2xl mx-auto px-0 md:px-8 lg:px-12 xl:px-16 pt-6 mt-4">
        {PricingContent.map((val, i) => (
          <PricingCard key={i} val={val} i={i} sliderIndex={globalSliderIndex} />
        ))}
      </div>
    </div>
  );
};

export const PricingCard: React.FC<PricingCardProps> = (props) => {
  const { val, i, className, style, sliderIndex } = props;
  const { t } = useTranslation("pricing");
  const extractedSrc = val.bgUrl?.match(/url\((.*?)\)/)?.[1] || "/images/icon/76.svg";
  
  return (
    <div
      className={`w-full ${className || ""}`}
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay={val.animationDelay}
      style={style}
      key={i}
    >
      <div
        className={`relative flex flex-col justify-between rounded-xl bg-white px-5 md:px-7 py-7 transition-all duration-300 hover:shadow-lg h-full border ${val.activeClass?.includes("most-popular") ? "border-[2px] border-primary" : "border-gray-200"}`}
        style={{
          borderColor: val.activeClass?.includes("most-popular") ? val.bgColor : "#e5e7eb",
        }}
      >
        {val.packDetails && (
          <div 
            className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[160px] text-center rounded-lg px-3 py-1 font-semibold text-xs shadow-sm whitespace-nowrap tracking-wide"
            style={{
              backgroundColor: val.activeClass?.includes("most-popular") ? val.bgColor : "#f1f5f9",
              color: val.activeClass?.includes("most-popular") ? "#fff" : val.bgColor,
            }}
          >
            {val.packDetails}
          </div>
        )}
        
        {props.children ? (
          props.children
        ) : (
          <div className="flex flex-col h-full items-start text-left">
            <div className="w-full mb-4 pb-4 border-b" style={{ borderColor: `${val.bgColor}30` }}>
              <div className="font-playfair font-bold text-2xl leading-tight" style={{ color: val.bgColor }}>
                {(val.packName === "Standard" && val.prices?.[sliderIndex]?.text === "0") ? "Free Starter" : val.packName}
              </div>
              <div className="flex items-baseline mt-3">
                {val.price === "Custom" || (val.durationNumber === "forever" && val.price === "0") ? (
                  <span className="font-inter text-3xl lg:text-[2.5rem] font-bold text-slate-800">
                    {val.price === "Custom" ? "Custom" : "$0"}
                  </span>
                ) : (
                  <span className="font-inter text-3xl lg:text-[2.5rem] font-bold text-slate-800">
                    $
                    {
                      val.prices && val.prices.length > 0
                        ? val.durationNumber === "billed annually"
                          ? val.prices[sliderIndex]?.discountedText
                          : val.prices[sliderIndex]?.text
                        : val.price || "0.00"
                    }
                  </span>
                )}
                {val.durationNumber === "billed annually" && val.prices && val.prices.length > 0 && val.prices[sliderIndex]?.text !== "0" && (
                  <span className="text-slate-400 line-through text-base ml-2">
                    ${val.prices[sliderIndex]?.text}
                  </span>
                )}
                {val.price !== "Custom" && val.prices?.[sliderIndex]?.text !== "0" && (
                  <span className="text-slate-500 font-medium text-sm ml-1.5">/ {t(val.durationNumber === "forever" ? "forever" : "month")}</span>
                )}
              </div>
              {val.price !== "Custom" && val.durationNumber !== "forever" && val.prices?.[sliderIndex]?.text !== "0" && (
                 <div className="text-slate-500 text-xs font-medium mt-1">
                   {val.durationNumber === "billed annually" ? t("billedAnnually") : t("billedMonthly")}
                 </div>
              )}
            </div>
            
            <div className="w-full pt-1 mb-1">
              <p className="text-slate-700 font-medium mb-4 text-[13px] leading-relaxed">
                {val.packName === "Professional" 
                  ? "Perfect for teams who want APIs and complete Whitelabeling." 
                  : val.packName === "Standard" 
                  ? "Best for individuals and small teams discovering credentials."
                  : val.packName === "Free" || val.packName === "Free Starter"
                  ? "Best for smaller teams who want to simplify their credentialing."
                  : "Specifically made for teams who need full customization."}
              </p>
            </div>
            
            <div className="flex-grow w-full mt-1">
              <p className="text-slate-800 font-medium text-[13px] mb-3">
                {val.packName === "Professional" ? "All the features of Standard, and:" : 
                 val.packName === "Enterprise" ? "All the features of Professional, and:" : "Key features:"}
              </p>
              <ul className="space-y-2.5 mb-6 w-full">
                {((val.packName === "Standard" && val.prices?.[sliderIndex]?.text === "0")
                  ? [
                      "{limit} free credentials",
                      "Event limit: 2 events",
                      "1 seat (limited)",
                      "LinkedIn integration for certifications",
                      "Bulk certificate and badge issuance",
                      "Certificate builder and badge builder",
                      "Mass distribution via email"
                    ]
                  : val.features)?.map((list, idx) => (
                  <li key={idx} className="flex items-start">
                    <i className="box-content block font-icon w-3.5 h-3.5 mr-2.5 mt-0.5 shrink-0">
                      {extractedSrc.endsWith('.svg') || extractedSrc.includes('/') ? (
                        <img src={extractedSrc} alt="check" className="w-full h-full object-contain" />
                      ) : (
                        <div className="w-full h-full rounded-full flex items-center justify-center" style={{ backgroundColor: val.bgColor }}>
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                      )}
                    </i>
                    <span className="text-slate-600 font-medium text-sm leading-relaxed">
                      {list.includes("{limit}") && val.prices && val.prices.length > 0
                        ? list.replaceAll(
                            "{limit}",
                            (val.durationNumber === "billed annually"
                              ? val.prices[sliderIndex].limit
                              : val.prices[sliderIndex].limit
                            ).toString()
                          )
                        : list}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-auto w-full pt-4">
              <a 
                href={val.buttonLink || "https://app.certopus.com"} 
                className="block w-full py-2.5 rounded-lg text-center font-semibold text-[13px] transition-all duration-300"
                style={{
                  backgroundColor: val.activeClass?.includes("most-popular") ? val.bgColor : "#f8fafc",
                  color: val.activeClass?.includes("most-popular") ? "#fff" : val.bgColor,
                  ...(!val.activeClass?.includes("most-popular") && { border: `1px solid ${val.bgColor}` })
                }}
                onMouseEnter={(e) => {
                  if (!val.activeClass?.includes("most-popular")) {
                    e.currentTarget.style.backgroundColor = val.bgColor || "#011E53";
                    e.currentTarget.style.color = "#fff";
                  } else {
                    e.currentTarget.style.opacity = "0.9";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!val.activeClass?.includes("most-popular")) {
                    e.currentTarget.style.backgroundColor = "#f8fafc";
                    e.currentTarget.style.color = val.bgColor || "#011E53";
                  } else {
                    e.currentTarget.style.opacity = "1";
                  }
                }}
              >
                {val.buttonText || t("signUpNow")}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingMonthly;

// export { PricingCard };
