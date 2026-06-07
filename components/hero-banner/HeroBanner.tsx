import React from "react";
import BrandTwo from "../brand/BrandTwo";
import Modal from "react-modal";
import { Playfair_Display } from "next/font/google";
import Rive, { Layout, Fit, Alignment } from "@rive-app/react-canvas";
import constants from "../../elements/constants";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronRight, MoveRight } from "lucide-react";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
});

if (typeof window !== "undefined") {
  Modal.setAppElement("body");
}

const HeroBannerFive = () => {
  const { t } = useTranslation(["home"]);
  return (
    <div className="hero-banner-five">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row">
          <div className="lg:w-11/12 md:w-10/12">
            <h2
              className={`${playfairDisplay.className} md:text-left text-center text-6xl/tight text-brand-primary`}
            >
              {t("heroTitle") + " "}
              <span className="text-brand-secondary">
                Digital
                <br />
                Certificates
              </span>{" "}
              & <span className="text-brand-secondary">Badges</span>.
            </h2>
            <p className="pb-2 text-lg text-center md:text-left hero-sub-heading">
              {t("heroSub")}
            </p>
            <div className="flex flex-col items-center justify-start gap-6 sm:flex-row ">
              {/* Outlined Button */}
              <Link href="https://app.certopus.com/">
                <Button variant="outline" size="xl">
                  <div className="flex items-center gap-7">
                    <div className="flex flex-col items-start">
                      <span className="text-sm font-normal">
                        {t("claimFree")}
                      </span>
                      <strong className="font-semibold text-lg/3">
                        50 Credits
                      </strong>
                    </div>
                    <MoveRight />
                  </div>
                </Button>
              </Link>
              {/* Blank Space */}
              <Link href="https://cal.com/vraj-certopus/30min">
                <div className="font-light text-xl/5 gap-7">
                  <Button size="xl">
                    <div className="font-medium text-lg/6">{t("bookDemo")}</div>
                    <MoveRight />
                  </Button>
                </div>
              </Link>
            </div>
            <p
              className="mt-4 mb-5 text-sm text-center md:text-left sing-in-call"
              data-aos="fade-up"
              data-aos-duration="1200"
              data-aos-delay="400"
            >
              {t("contactUs")}{" "}
              <span>
                <a
                  href="mailto:support@certopus.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 underline"
                >
                  {t("email")}
                </a>
              </span>
              ,{" "}
              <span>
                <a
                  href="https://wa.me/919558817787"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 underline"
                >
                  WhatsApp
                </a>
              </span>
            </p>
          </div>

          <div
            className="md:w-5/12 relative top-[-80px] hidden md:block transition-transform duration-[1200ms]"
            data-aos="animation-translate-down"
            data-aos-delay="800"
          >
            <Rive
              style={{
                width: "625px",
                height: "625px",
              }}
              src="/images/certopus_landing.riv"
              layout={
                new Layout({ fit: Fit.Cover, alignment: Alignment.Center })
              }
            />
          </div>
        </div>
      </div>

      <Image
        src="/images/shape/bgLanding.svg"
        alt="shape"
        className="object-cover object-right shapes shape-three"
        loading="eager"
        width={500}
        height={700}
      />

      <div className="mt-6 partner-slider-two">
        <p className="text-center">
          <span>{constants.organisations}+</span> {t("orgUsers")}
        </p>
        <div className="partnerSliderTwo">
          <BrandTwo />
        </div>
      </div>
    </div>
    // /.hero-banner-five
  );
};

export default HeroBannerFive;
