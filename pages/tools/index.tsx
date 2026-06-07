import React, { useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import LandingSolidCard from "@/components/home/LandingSolidCard";
import FooterSeven from "@/components/footer/FooterSeven";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import { FaFileSignature } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import TryFree from "@/components/badgesLanding/TryFree";
import Head from "next/head";
import AOS from "aos";
import styles from "@/styles/Home.module.sass";
import { Breakpoint, breakpoints } from "@/lib/theme";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
});

type ToolCardData = {
  title: string;
  subtitle: string;
  button: string;
  backgroundColor: string;
  icon?: JSX.Element;
  link: string;
  image?: string;
};

export default function Tools() {
  useEffect(() => {
    AOS.init();
  }, []);

  const toolCardData: ToolCardData[] = [
    {
      title: "Badge Maker",
      subtitle:
        "Create professional ID badges and name tags instantly. Free online badge designer with templates, photo upload, and high-quality downloads.",
      button: "Explore Tool",
      backgroundColor: "var(--certopus-burgundy)",
      link: "/tools/badge-maker",
      image: "/images/badge.png",
    },
    {
      title: "Digital Signature Creator",
      subtitle:
        "Create a professional digital signature with ease. Choose from 16 elegant fonts, customize colors, and download your perfect signature instantly.",
      button: "Explore Tool",
      backgroundColor: "var(--certopus-teal)",
      link: "/tools/signature-creator",
      image: "/images/digital-signature.png",
    },
    {
      title: "Design Tool",
      subtitle:
        "Unleash your creativity with our design tool. Create stunning visuals, customize templates, and bring your ideas to life.",
      button: "Explore Tool",
      backgroundColor: "var(--certopus-voilet)",
      link: "https://design.certopus.com",

      image: "/images/design-tools.png",
    },
    {
      title: "Background Remover",
      subtitle:
        "Easily remove backgrounds from images. Upload your photo and get a clear, professional result instantly.",
      button: "Explore Tool",
      backgroundColor: "var(--certopus-copper)",
      link: "/tools/background-remover",
      image: "/images/bg-remove.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>
          Certopus Tools | Badge Maker, Digital Signature, Design & Background
          Remover
        </title>
        <meta
          name="description"
          content="Explore Certopus Tools - Free Badge Maker, Digital Signature Creator, Design Tool, and Background Remover. Simplify your workflow with innovative tools for professionals and creatives."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://certopus.com/tools/page" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Certopus Tools | Badge Maker, Digital Signature, Design & Background Remover"
        />
        <meta
          property="keywords"
          content="Certopus tools, badge maker, digital signature creator, design tool, background remover, online tools, professional tools, creative tools, remove image background, Certopus design, free badge maker, ID badges, name tags"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/tools-preview.webp?updatedAt=1676895856803"
        />
        <meta
          property="og:description"
          content="Certopus Tools empower your digital journey with innovative tools like the Badge Maker, Digital Signature Creator, Design Tool, and Background Remover. Streamline your workflow today!"
        />
        <meta
          property="og:site_name"
          content="Certopus | Simplify Your Workflow"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/tools-preview.webp?updatedAt=1676895856803"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Certopus Tools | Badge Maker, Digital Signature, Design & Background Remover"
        />
        <meta
          property="twitter:description"
          content="Explore Certopus Tools - Free Badge Maker, Digital Signature Creator, Design Tool, and Background Remover. Simplify your workflow with innovative tools for professionals and creatives."
        />
        <link rel="canonical" href="https://certopus.com/tools" />
        <link
          rel="preload"
          as="image"
          href="https://ik.imagekit.io/certopus/tools-bg.svg"
        />
      </Head>
      <div className="font-source-sans-pro">
        <HeaderLanding showLoginButton={false} />

        {/* Title Section */}
        <div className="container px-4 mx-auto mt-32 text-center">
          <h1
            className={`${playfairDisplay.className} text-4xl font-bold text-primary`}
          >
            <span className="text-[#FF6634]">Certopus</span> Tools
          </h1>
          <p className="mt-2 text-lg">
            Empowering your digital journey with innovative tools
          </p>
        </div>

        {/* Tool Cards Section with responsive layout */}
        {/* <main className="max-w-[90%] mx-auto px-4 py-12">
        <section className="flex flex-col justify-center w-full gap-8 xl:flex-row">
          <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4">
            {toolCardData.map((card, index) => (
              <LandingSolidCard
                key={index}
                index={index}
                {...card}
              />
            ))}
          </div>
        </section>
      </main> */}
          <div
            className={`${styles.landingCards}`}
            style={{ maxWidth: "90%" }}
            key="typesCard"
            data-aos="fade-up"
          >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-4">
            {toolCardData.map((card, index) => ( 
              <LandingSolidCard
                key={index}
                index={index}
                {...card}
              imgClass={`transform -translate-y-1/2 w-[200px] h-auto`}
                style={{ maxHeight: "400px", height: "400px" }}
              />
            ))}
          </div>
        </div>

        <TryFree />

        {/* Footer Section */}
        <div
          className="px-6 pt-3 mx-auto max-w-7xl aos-init aos-animate pb-7"
          data-aos="fade-up"
        >
          <FooterSeven />
        </div>
      </div>
    </div>
  );
}
