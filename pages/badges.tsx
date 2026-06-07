import React, { useEffect, useState } from "react";
import Head from "next/head";
import Hero from "../components/badgesLanding/Hero.tsx";
import Benefit from "../components/badgesLanding/Benefit.js";
import Features from "../components/badgesLanding/Features.js";
import Integrations from "../components/badgesLanding/Integrations.js";
import Faq from "../components/badgesLanding/Faq.js";
import TryFree from "../components/badgesLanding/TryFree.js";
import FooterSeven from "../components/footer/FooterSeven.tsx";
import CopyRightFive from "../components/footer/CopyRightFive.tsx";
import HeaderLanding from "../components/header/landing/HeaderLanding.tsx";
import TestimonialFour from "../components/testimonial/TestimonialFour.jsx";
import BookPopup from "../components/book.tsx";
import dynamic from "next/dynamic";
import Testimonials from "@/components/home/Testimonials.jsx";

const Intercom = dynamic(() => import("../elements/intercom.js"), {
  ssr: false,
});

function BadgesLanding(): JSX.Element {
  const [showIntercom, setShowIntercom] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        if (!showIntercom) {
          setShowIntercom(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showIntercom]);

  return (
    <>
      <Head>
        <title>Digital Badges | Certopus</title>
        <meta
          name="description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates & digital badges right from your fingertips."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="Digital Badges | Certopus" />
        <meta
          property="keywords"
          content="Certopus, digital badges, digital badge, digital badging, Digital badges for education, Benefits of digital badges, Digital badge platform, Digital badges for professional development, Gamification with digital badges, Digital badge design, Digital badges for skill recognition, Open badges, Digital badges for employee recognition, digital badges for students, badges for students, accredible alternatives, credly alternatives, sertifier alternatives, digital credentials platform, generate certificate, digital credentials, what are digital credentials"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certotest/webiste-thumbnail_9Ce9Jq2zC.png"
        />
        <meta
          property="og:description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates & digital badges right from your fingertips."
        />
        <meta property="og:site_name" content="Digital Badges | Certopus" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certotest/webiste-thumbnail_9Ce9Jq2zC.png"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta property="twitter:title" content="Digital Badges | Certopus" />
        <meta
          property="twitter:description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates & digital badges right from your fingertips."
        />
        <link rel="canonical" href="https://certopus.com/badges"></link>
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <BookPopup />
        <HeaderLanding />
        <Hero />

        <Benefit />
        <Features />
        <Integrations />
        <Faq />
        {/* <div
          className="mt-20 client-feedback-slider-four md:mt-10"
          id="testimonials"
        >
          <div className="inner-container">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-2xl mb-0 text-center">
                <div className="text-3xl font-bold ">
                  <h2>
                    Look what our clients have to say
                  </h2>
                </div>
              </div>
            </div>
            <div className="clientSliderFour slick-nav-none">
              <TestimonialFour />
            </div>
            <img
              src="images/shape/141.svg"
              alt="shape"
              className="mt-4 shapes shape-one"
            />
            <img
              src="images/shape/142.svg"
              alt="shape"
              className="shapes shape-two"
            />
          </div>
        </div> */}
        <Testimonials />
        <TryFree />
        <footer className="theme-footer-seven mt-30 md:mt-25">
          <div className="px-6 mx-auto max-w-7xl" data-aos="fade-up">
            {" "}
            {/* Adjusted to use consistent width */}
            <FooterSeven />
            <CopyRightFive />
          </div>

          {/* /.lg-container */}
        </footer>
      </div>
    </>
  );
}

export default BadgesLanding;
