import React, { useEffect, useState } from "react";
import Head from "next/head";
import HeaderLanding from "../components/header/landing/HeaderLanding.tsx";
import HeroBannerFive from "../components/hero-banner/HeroBanner";
import CounterTwo from "../components/counter/CounterTwo";
import FooterSeven from "../components/footer/FooterSeven.tsx";
import CopyRightFive from "../components/footer/CopyRightFive.tsx";
import BookPopup from "../components/book.tsx";
import LandingSolidCard from "../components/home/LandingSolidCard";
import styles from "../styles/Home.module.sass";
import GetStarted, { GetStartedEnd } from "../components/home/GetStarted.tsx";
import Testimonials from "../components/home/Testimonials";
import Integrations from "../components/home/Integrations";
import SocialSharing from "../components/home/SocailSharing.jsx";
import SocialProof from "../components/home/SocailProof.jsx";
import FeaturesSection from "../components/home/FeaturesSection";
import Resources from "../components/home/Resources";
import PolygonCard from "../components/home/PolygonCard";
import TryFree from "../components/badgesLanding/TryFree";
import dynamic from "next/dynamic";

import { Playfair_Display } from "next/font/google";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import AnniversaryBanner from "@/components/anniversary-banner/anniversary-banner.tsx";
import BlackFridayBanner from "@/components/blackfriday-banner/BlackFridayBanner.tsx";
import Link from "next/link";
import { Button } from "@/components/ui/button.tsx";
import { MoveRight } from "lucide-react";
// import Link from "next/link.js";

// Define the type for CardData to represent the data for each card

type CardData = {
  image: string;
  title: string;
  subtitle: string;
  button: string;
  backgroundColor: string;
};

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});
// Dynamically import Intercom component
const Intercom = dynamic(() => import("../elements/intercom"), { ssr: false });

const Home: React.FC = () => {
  // State variables for click tracking and Intercom visibility
  const [click1, setClick1] = useState(false);
  const [showIntercom, setShowIntercom] = useState(false);

  // Get translation function
  const { t } = useTranslation(["home"]);

  useEffect(() => {
    const handleScroll = () => {
      // Load Intercom when user has scrolled more than 5px
      if (window.scrollY > 5) {
        if (!showIntercom) {
          setShowIntercom(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Define card data array
  const cardData: CardData[] = [
    {
      image: "https://ik.imagekit.io/certopus/extras/landingCardBadge.png",
      title: "Digital Badges",
      subtitle: t("cards.one"),
      button: t("bookDemo"),
      backgroundColor: "var(--certopus-burgundy)",
    },
    {
      image:
        "https://ik.imagekit.io/certopus/extras/landingCardCertificate.png",
      title: "Digital Certificates",
      subtitle: t("cards.two"),
      button: t("bookDemo"),
      backgroundColor: "var(--certopus-teal)",
    },
    {
      image: "https://ik.imagekit.io/certopus/extras/landingCardMicro.png",
      title: "Micro-Credentials",
      subtitle: t("cards.three"),
      button: t("bookDemo"),
      backgroundColor: "var(--certopus-voilet)",
    },
  ];

  // JSX content
  return (
    <div className="main-page-wrapper font-source-sans-pro">
      {/* Head component for SEO and metadata */}
      <Head>
        <title>{t("title")}</title>
        <meta name="description" content={t("description")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content={t("title")} />
        <meta property="keywords" content={t("keywords")} />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp"
        />
        <meta property="og:description" content={t("description")} />
        <meta property="og:site_name" content={t("title")} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta property="twitter:title" content={t("title")} />
        <meta property="twitter:description" content={t("description")} />
        <link rel="canonical" href="https://certopus.com" />
        <link rel="preload" as="image" href="/images/shape/bgLanding.svg" />
        {/* <script async src="https://tally.so/widgets/embed.js"></script> */}
      </Head>
      
      {showIntercom && <Intercom />}
      <BookPopup />

      {/* Black Friday Banner */}
      {/* <BlackFridayBanner /> */}

      {/* Header component */}
      <HeaderLanding />
      {/* End HeaderLanding */}
      <HeroBannerFive />

      {/* Landing cards section */}
      <div className={styles.landingCards} key="typesCard" data-aos="fade-up">
        {cardData.map((card, index) => (
          <LandingSolidCard
            key={index}
            index={index}
            {...card}
            link={`https://cal.com/vraj-certopus/30min`}
          />
        ))}
      </div>

      {/* Get Started button */}
      <GetStarted />

      {/* Features section */}
      <FeaturesSection />

      {/* Social sharing component */}
      <SocialSharing />

      {/* Polygon card component */}
      <div className="relative max-w-screen-xl py-8 mx-auto" key="supportCard">
        <PolygonCard button={t("bookDemo")} />
      </div>

      {/* Integrations section */}
      <Integrations />

      {/* Testimonials section */}
      <Testimonials />

      {/* How to create certificates and badges section */}
      <div
        className={`relative flex flex-col items-center justify-center p-16 text-center ${styles.hideM}`}
      >
        {/* Top Left Image */}
        <img
          className={`absolute top-0 left-0 ${styles.rotateClockwise}`}
          src="images/shape/40.svg"
          alt="Rotating shape 40"
        />

        {/* Bottom Right Image */}
        <img
          className={`absolute bottom-0 right-0 ${styles.rotateCounterClockwise}`}
          src="images/shape/35.svg"
          alt="Rotating shape 35"
        />
        <h3 className={`${styles.landingH3} ${playfairDisplay.className}`}>
          How to create stunning <span>certificates</span> & <span>badges</span>{" "}
          in minutes?
        </h3>
        <p className="w-[70%] mt-3 mb-8">
          Free expert advice on how to create and deliver digital certificates
          and badges that suit your needs and goals.
        </p>
        <Link href="https://cal.com/vraj-certopus/30min">
          <Button variant="default" size="xl" className="text-lg">
            {t("bookDemo")}
            <MoveRight/>
          </Button>
        </Link>
      </div>
      {/* Resources section */}
      <Resources />

      {/* Try free section */}
      <TryFree />
      <br />
      {/* Footer */}
      <div className="px-6 mx-auto max-w-7xl" data-aos="fade-up">
        {" "}
        <FooterSeven />
        <CopyRightFive />
      </div>
    </div>
  );
};

export default Home;

// Define the type for SupportTickLiProps
type SupportTickLiProps = {
  text: string;
};

// SupportTickLi component
const SupportTickLi: React.FC<SupportTickLiProps> = ({ text }) => {
  return (
    <p key={`support-tick-li-${text}`} data-aos="fade-right">
      {/* SVG icon for support tick */}
      <svg
        width="24"
        height="22"
        viewBox="0 0 24 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Path definition for the SVG icon */}
        <path
          d="M7.22175 14.5746C7.336 14.5439 7.46793 14.4939 7.53866 14.3913C10.0304 10.7686 12.8894 7.28296 16.1414 4.23579C17.9494 2.54363 20.1628 1.14802 22.7815 0.0489693C23.2004 -0.126657 23.8369 0.196393 23.4357 0.600204C22.3549 1.68644 21.2831 2.77993 20.2204 3.88069C16.9384 7.28296 14.0237 10.9955 11.6462 15.0131C10.5273 16.9018 9.41109 18.7922 8.2976 20.6844C7.71683 21.6689 6.06021 21.4407 5.44544 20.6177C4.12535 18.913 2.80458 17.2083 1.48448 15.5036C1.0425 14.9232 2.02768 13.9735 2.60845 14.5543C3.83096 15.7771 5.05347 16.9996 6.27598 18.2221C6.57811 18.5242 6.87873 18.2126 7.0593 17.8782C7.67268 16.6862 8.27806 15.4951 8.87642 14.3058C8.99149 14.0649 9.16349 13.8373 9.22175 13.5746Z"
          fill="url(#paint0_linear_15_16)"
        />
        {/* Gradient definition for the SVG icon */}
        <defs>
          <linearGradient
            id="paint0_linear_15_16"
            x1="12"
            y1="0.0488884"
            x2="12"
            y2="21.952"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#11AA7B" />
            <stop offset="1" stopColor="#96CCFF" />
          </linearGradient>
        </defs>
      </svg>
      {/* Display the text */}
      {text}
    </p>
  );
};

// Define the TimeLeft interface
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
      // Will be passed to the page component as props
    },
  };
}
