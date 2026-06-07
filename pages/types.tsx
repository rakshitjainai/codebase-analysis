import React from "react";

export interface Price {
  amount?: number;
  currency?: string;
  discountedText?: string;
  text: string;
  value: number;
  limit: number;
}

export interface PricingContentItem {
  bgColor?: string;
  bgUrl?: string;
  animationDelay?: string;
  activeClass?: string;
  packName?: string;
  packDetails?: string;
  price?: string;
  durationNumber?: string;
  trialText?: string;
  features?: string[];
  buttonText?: string;
  buttonLink?: string;
  facility?: string;
  originalPrice?: string;
  prices: Price[];
}

const TypesPage: React.FC = () => {
  return <div>Placeholder content</div>;
};

export default TypesPage;
