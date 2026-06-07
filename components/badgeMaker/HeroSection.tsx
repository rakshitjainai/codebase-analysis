import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import BrandTwo from "../brand/BrandTwo";
import constants from "../../elements/constants";
import styles from "../../styles/Badges.module.sass";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"], 
  display: "swap", 
  weight: "700" 
});

const HeroSection: React.FC = () => {
  return (
    <div className="hero-banner-five">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap pl-4 md:pl-16 lg:pl-16">
          <div className="xl:w-7/12 lg:w-11/12 md:w-10/12 pl-4 md:pl-[56px] max-w-[800px] text-left">
            <h1
              className={`${playfairDisplay.className} text-3xl md:text-5xl text-left font-bold text-[#2c353d]`}
            >
              Free Online <span style={{ color: "#ff6e30" }}>Badge Maker</span> <br />
              Create Custom ID Badges &<br />
              <span style={{ color: "#ff6e30" }}>Name Tags</span> Instantly
            </h1>

            <p
              className="hero-sub-heading text-left pb-2 max-w-[80%] md:max-w-full"
              style={{ paddingBottom: "10px" }}
            >
              Are you looking for a free badge maker online that's simple, fast, and doesn't require any design skills? 
              The Certopus Online Badge Designer is your all-in-one custom badge creator for events, employees, students, 
              virtual meetings, and more.
            </p>

            <div className="homepage-cta-align">
              <div className="flex flex-col items-start space-y-4">
                <div className="flex flex-wrap items-center button-group space-x-4">
                  <Link
                    href="https://design.certopus.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center windows-button"
                    data-aos="fade-up"
                    data-aos-duration="1200"
                    data-aos-delay="300"
                    style={{
                      marginLeft: "0px",
                      fontSize: "14px",
                      pointerEvents: "all",
                    }}
                  >
                    <svg 
                      className="h-8 mr-2 text-white" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                    </svg>
                    <div>
                      <span>Start Creating</span>
                      <strong
                        className="text-xs mt-2"
                        style={{ fontSize: "14px" }}
                      >
                        FREE BADGE MAKER
                      </strong>
                    </div>
                  </Link>

                  <Link
                    href="https://cal.com/vraj-certopus/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center windows-button"
                    data-aos="fade-up"
                    data-aos-duration="1200"
                    data-aos-delay="300"
                    style={{
                      marginLeft: "0px",
                      fontSize: "14px",
                      pointerEvents: "all",
                    }}
                  >
                    <div>
                      <strong
                        className="text-xs"
                        style={{ marginLeft: "-18px", fontSize: "14px" }}
                      >
                        Schedule a Demo
                      </strong>
                    </div>
                  </Link>
                </div>

                <p
                  className="text-left aos-init aos-animate text-base"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="400"
                >
                  <span style={{ color: "grey" }}>Contact us </span>
                  <span>
                    <a
                      href="mailto:support@certopus.com"
                      target="_blank"
                      rel="noreferrer"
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
                    >
                      WhatsApp
                    </a>
                  </span>
                </p>
              </div>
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

    </div>
  );
};

export default HeroSection;
