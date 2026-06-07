import React, { useEffect, useState } from "react";
import Head from "next/head";
import { Playfair_Display } from "next/font/google";
import HeaderLanding from "../../../components/header/landing/HeaderLanding";
import FooterSeven from "../../../components/footer/FooterSeven";
import CopyRightFive from "../../../components/footer/CopyRightFive";
import TryFree from "../../../components/badgesLanding/TryFree";
import HeroSection from "../../../components/badgeMaker/HeroSection";
import DesignerEmbed from "../../../components/badgeMaker/DesignerEmbed";
import HowItWorks from "../../../components/badgeMaker/HowItWorks";
import UseCases from "../../../components/badgeMaker/UseCases";
import WhyChoose from "../../../components/badgeMaker/WhyChoose";
import FAQ from "../../../components/badgeMaker/FAQ";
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

export default function BadgeMaker() {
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
          Free Online Badge Maker – Create Custom ID Badges & Name Tags
          Instantly | Certopus
        </title>
        <meta
          name="description"
          content="Create professional ID badges and name tags instantly with Certopus free badge maker. No software needed, drag-and-drop design, custom templates, photo upload support. Perfect for events, employees, students, and conferences."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://certopus.com/tools/badge-maker"
        />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Free Online Badge Maker – Create Custom ID Badges & Name Tags Instantly | Certopus"
        />
        <meta
          property="keywords"
          content="free badge maker, online badge creator, custom ID badges, name tags, badge design tool, printable badges, digital badges, employee badges, event badges, conference name tags, student ID cards, badge templates"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/badge-maker-preview.webp"
        />
        <meta
          property="og:description"
          content="Design professional badges and name tags with our free online badge maker. Drag-and-drop interface, custom templates, photo upload, and instant download."
        />
        <meta
          property="og:site_name"
          content="Certopus | Free Badge Maker Online"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/badge-maker-preview.webp"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Free Online Badge Maker – Create Custom ID Badges & Name Tags Instantly"
        />
        <meta
          property="twitter:description"
          content="Create professional ID badges and name tags instantly with our free online badge maker. No software needed, drag-and-drop design."
        />
        <link rel="canonical" href="https://certopus.com/tools/badge-maker" />
        <link
          rel="preload"
          as="image"
          href="https://ik.imagekit.io/certopus/badge-maker-hero.webp"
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
