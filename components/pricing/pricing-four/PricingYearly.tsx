import React from "react";
import { Slider } from "@mui/material";
import { PricingCard } from "./PricingMonthly";

import { Price, PricingContentItem } from "../../../pages/types";

// Add type for the props
interface PricingYearlyProps {
  onSliderChange: (value: any) => void; 
  globalSliderIndex: number;
}

const PricingContent: PricingContentItem[] = [
  {
    packName: "Standard",
    bgColor: "#FC9D00",
    bgUrl: "url(/images/icon/tick-yellow.svg)",
    price: "33.25",
    originalPrice: "39.99",
    durationNumber: "billed annually",
    facility: "with rollover",
    features: [
      "{limit} credentials per year",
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
      { text: "0", discountedText: "0", value: 0, limit: 250 },
      { text: "29.00", discountedText: "24.16", value: 1, limit: 1000 },
      { text: "55.08", discountedText: "45.90", value: 2, limit: 3000 },
      { text: "89.47", discountedText: "74.55", value: 3, limit: 6000 },
      { text: "145.34", discountedText: "121.11", value: 4, limit: 12000 },
      { text: "236.11", discountedText: "196.75", value: 5, limit: 24000 },
    ],
    packDetails: "",
  },
  {
    packName: "Professional",
    bgColor: "#E94862",
    bgUrl: "url(/images/icon/tick-pink.svg)",
    price: "62.42",
    originalPrice: "74.99",
    durationNumber: "billed annually",
    facility: "with rollover",
    features: [
      "{limit} credentials per year",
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
      { text: "54.00", discountedText: "45.00", value: 0, limit: 250 },
      { text: "99.00", discountedText: "82.50", value: 1, limit: 1000 },
      { text: "199.00", discountedText: "165.83", value: 2, limit: 3000 },
      { text: "299.00", discountedText: "249.16", value: 3, limit: 6000 },
      { text: "499.00", discountedText: "415.83", value: 4, limit: 12000 },
      { text: "869.00", discountedText: "724.16", value: 5, limit: 24000 },
    ],
    packDetails: "",
  },
  {
    packName: "Enterprise",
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
    packDetails: "",
  },
];

const PricingYearly: React.FC<PricingYearlyProps> = ({ onSliderChange, globalSliderIndex }) => {

  React.useEffect(() => {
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

export default PricingYearly;
