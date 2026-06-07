import React, { useEffect } from "react";
import Modal from "react-modal";
import BrandTwo from "../brand/BrandTwo";
import styles from "../../styles/Badges.module.sass";
import RiveLanding from "./RiveLanding";
import { Playfair_Display } from "next/font/google";
import constants from "../../elements/constants";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
});

if (typeof window !== "undefined") {
  Modal.setAppElement("body");
}

const Hero: React.FC = () => {
  return (
    <div className="hero-banner-five">
      <div className="container px-4 mx-auto ">
        <div className="flex flex-wrap pl-4 md:pl-16 lg:pl-16">
          <div className="xl:w-7/12 lg:w-11/12 md:w-10/12 pl-4 md:pl-[56px] max-w-[800px] text-left">
            <h2
              className={`${playfairDisplay.className} text-5xl md:text-6xl text-left font-bold text-brand-primary`}
              style={{ lineHeight: "1.219em" }}
            >
              Validate Skills, Boost <br /> Credibility with <br />
              <span style={{ color: "#ff6e30" }}>Digital Badges</span>
            </h2>

            <p
              className="hero-sub-heading text-left pb-2 max-w-[80%] md:max-w-full"
              style={{ paddingBottom: "10px" }}
            >
              Modernize your courses / programs / training with digital badges.
              You can design and issue Openbadges & W3C VC compliant digital
              badges using Certopus
            </p>

            <div className="homepage-cta-align">
                <div className="flex flex-col items-center justify-start gap-6 mt-4 sm:flex-row ">
                  {/* Outlined Button */}
                  <Link href="https://app.certopus.com/">
                    <Button variant="outline" size="xl">
                      <div className="flex items-center">
                        <img
                          src="images/logo/web-logo.png"
                          alt="icon"
                          className="h-6 mt-1 mr-2"
                        />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-normal">
                            Free Trial
                          </span>
                          <strong className="font-semibold text-lg/3">
                            Get Started
                          </strong>
                        </div>
                      </div>
                    </Button>
                  </Link>
                  {/* Blank Space */}
                  <Link href="https://cal.com/vraj-certopus/30min">
                    <div className="font-light text-xl/5 gap-7">
                      <Button size="xl">
                        <div className="font-medium text-lg/6">Book a Demo</div>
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
                  Contact us{" "}
                  <span>
                    <a
                      href="mailto:support@certopus.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 underline"
                    >
                      Email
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
          </div>
          <div
            className={`${styles.illus} xl:w-5/12 aos-init aos-animate desktop-only`}
            style={{ position: "absolute", top: "-15%", left: "47.5%" }}
            data-aos="animation-translate-down"
            data-aos-delay="800"
            data-aos-duration="1200"
          >
            <iframe
              style={{ border: "none" }}
              width="700"
              src="https://rive.app/s/-ZFatNJvlkaMp_gLidLDZg/embed"
              allowFullScreen
              height="750"
            ></iframe>
          </div>
        </div>
        <br />
      </div>
      <div className="partner-slider-two mt-28 md:mt-20">
        <div className="container px-4 mx-auto">
          <p className="mt-0 text-center">
            <span>{constants.organisations}+</span> organizations have
            streamlined their certificate issuance with Certopus
          </p>
          <div className="partnerSliderTwo">
            <BrandTwo />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
