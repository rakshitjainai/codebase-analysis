import React, { useEffect, useState } from "react";
import Head from "next/head";
import { Playfair_Display } from "next/font/google";
import HeaderLanding from "../../../components/header/landing/HeaderLanding";
import FooterSeven from "../../../components/footer/FooterSeven";
import CopyRightFive from "../../../components/footer/CopyRightFive";
import TryFree from "../../../components/badgesLanding/TryFree";
import HeroSection from "../../../components/certificateMaker/HeroSection";
import DesignerEmbed from "../../../components/certificateMaker/DesignerEmbed";
import HowItWorks from "../../../components/certificateMaker/HowItWorks";
import UseCases from "../../../components/certificateMaker/UseCases";
import WhyChoose from "../../../components/certificateMaker/WhyChoose";
import FAQ from "../../../components/certificateMaker/FAQ";
import BookPopup from "../../../components/book.tsx";
import AOS from "aos";
import "aos/dist/aos.css";
import dynamic from "next/dynamic";

const Intercom = dynamic(() => import("../../../elements/intercom"), {
  ssr: false,
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export default function CertificateMaker() {
  const [showIntercom, setShowIntercom] = useState(false);

  useEffect(() => {
    AOS.init();
  }, []);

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
        <title>
          Free Online Certificate Maker & Automatic Generator
        </title>
        <meta
          name="description"
          content="Certopus is a free professional certificate maker designed for people who treat credentials as part of their identity. Create secure, branded certificates online."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://certopus.com/tools/certificate-maker"
        />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Free Online Certificate Maker & Automatic Generator"
        />
        <meta
          property="keywords"
          content="free certificate maker, online certificate creator, printable certificates, digital certificates, certificate templates, bulk certificate generation"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp"
        />
        <meta
          property="og:description"
          content="Certopus is a free professional certificate maker designed for people who treat credentials as part of their identity. Create secure, branded certificates online."
        />
        <meta
          property="og:site_name"
          content="Certopus | Free Certificate Maker Online"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Free Online Certificate Maker & Automatic Generator"
        />
        <meta
          property="twitter:description"
          content="Certopus is a free professional certificate maker designed for people who treat credentials as part of their identity. Create secure, branded certificates online."
        />
        <link rel="canonical" href="https://certopus.com/tools/certificate-maker" />
        <link
          rel="preload"
          as="image"
          href="https://ik.imagekit.io/certopus/certificate-maker-hero.webp"
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <BookPopup />
        <HeaderLanding />

        {/* Hero Section */}
        <HeroSection />

        {/* Designer Embed */}
        <DesignerEmbed />

        {/* Why Choose Certopus */}
        <WhyChoose />

        {/* How It Works */}
        <HowItWorks />

        {/* Use Cases */}
        <UseCases />

        {/* FAQ Section */}
        <FAQ />

        {/* Try Free Section */}
        <TryFree />

        {/* Footer */}
        <footer className="theme-footer-seven mt-30 md:mt-25">
          <div className="max-w-7xl mx-auto px-6" data-aos="fade-up">
            <FooterSeven />
            <CopyRightFive />
          </div>
        </footer>
      </div>
    </>
  );
}
