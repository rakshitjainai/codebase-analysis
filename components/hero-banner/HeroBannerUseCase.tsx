import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { Button } from "@/components/ui/button";
import BrandTwo from "../brand/BrandTwo";
import constants from "../../elements/constants";

interface HeroBannerUseCaseProps {
  headline: React.ReactNode;
  subheadline: string;
}

export default function HeroBannerUseCase({
  headline,
  subheadline,
}: HeroBannerUseCaseProps) {
  const { t } = useTranslation(["home"]);

  return (
    <div className="bg-white flex flex-col items-center w-full pb-4 pt-0">
      <div className="w-full px-4 sm:px-6 md:px-8 mt-2 md:mt-4">
        <section className="bg-[#011E53] w-full px-6 py-6 md:px-10 md:py-8 rounded-[20px] shadow-lg overflow-hidden">
          <div className="max-w-[1312px] w-full mx-auto">
            <div className="flex w-full items-center justify-between flex-col md:flex-row gap-6 lg:gap-8">

              {/* Left Content Area */}
              <div className="flex flex-col w-full gap-2 md:gap-3 lg:max-w-[560px] sm:max-w-[500px]">
                <p className="m-0 text-[#FF6E30] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.1em] opacity-90">
                  {t("digitalCredentials", { defaultValue: "Digital Credentials" })}
                </p>
                <h1 className="text-balance m-0 font-playfair text-white text-[32px] sm:text-[36px] md:text-[42px] lg:text-[48px] font-bold leading-[1.15]">
                  {headline}
                </h1>
                <div className="flex flex-col gap-4 mt-1">
                  <p className="text-white/80 text-[16px] lg:text-[18px] leading-[1.6] max-w-xl">
                    {subheadline}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <Link href="https://cal.com/vraj-certopus/30min">
                      <Button
                        variant="default"
                        className="bg-[#FF6E30] hover:bg-[#E55A1F] text-white font-medium text-[16px] h-[52px] px-8 rounded-md shadow-sm transition-colors"
                      >
                        {t("bookDemo30", { defaultValue: "Book a free 30-minute demo" })}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="relative flex items-center justify-center w-full h-full max-h-[250px] sm:max-h-[350px] md:max-w-[420px] md:max-h-[300px] lg:max-w-[500px] lg:max-h-[380px] overflow-hidden rounded-xl">
                <div className="w-full h-full flex items-center justify-center">
                  <Image
                    alt="Hero illustration"
                    width={1200}
                    height={900}
                    className="object-contain w-full h-full transform transition-transform duration-700 hover:scale-105 drop-shadow-2xl"
                    src="https://website-media.deel.com/Hug_Bound_54c23d459e.png"
                    unoptimized
                  />
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* Logo Stripe */}
      <section className="w-full px-4 sm:px-6 lg:px-12 pt-10 md:pt-12 pb-6 bg-white">
        <div className="mx-auto flex w-full max-w-[1312px] flex-col items-center gap-6">
          <p className="m-0 text-[#1C2024] text-[14px] uppercase font-bold tracking-[0.1em] text-center opacity-80">
            {t("trustedBy", { defaultValue: `Trusted by ${constants.organisations}+ companies from startups to enterprise` })}
          </p>
          <div className="w-full overflow-hidden partner-slider-two">
            <div className="partnerSliderTwo px-4">
              <BrandTwo />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
