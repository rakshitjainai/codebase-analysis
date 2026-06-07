import React, { useEffect, useState, useRef } from "react";
import Head from "next/head";
import TryFree from "../components/badgesLanding/TryFree";
import FooterSeven from "../components/footer/FooterSeven";
import CopyRightFive from "../components/footer/CopyRightFive";
import HeaderLanding from "../components/header/landing/HeaderLanding";
import styles from "../styles/Stories.module.sass";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });
const playfairDisplay400 = Playfair_Display({
  subsets: ["latin"],display: "swap",
  weight: "400",
});

import dynamic from "next/dynamic";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa";

const Intercom = dynamic(() => import("../elements/intercom"), {
  ssr: false,
});

function About() {
  const [showIntercom, setShowIntercom] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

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
  return (
    <>
      <Head>
        <title>About Certopus</title>
        <meta
          name="description"
          content="Learn how Certopus was born out of a shared experience and a simple idea."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/about" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="About Certopus | Digital Credentials Platform"
        />
        <meta
          property="keywords"
          content="Certopus, Digital Credentials, Certificates, Diplomas, Licenses, Certopus Values, Certopus Mission, Certopus Vision"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp?updatedAt=1676895856803"
        />
        <meta
          property="og:description"
          content="Learn how Certopus was born out of a shared experience and a simple idea."
        />
        <meta
          property="og:site_name"
          content="Certopus - Digital Credentials Platform"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp?updatedAt=1676895856803"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="About Certopus | Digital Credentials Platform"
        />
        <meta
          property="twitter:description"
          content="Learn how Certopus was born out of a shared experience and a simple idea."
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="font-source-sans-pro">
        <HeaderLanding />

        <div
          className={styles.heroCard + " " + styles.cardSoftShadow}
          style={{
            // @ts-ignore
            "--soft-shadow-color": "#032A70",
          }}
        >
          <div
            className={styles.rotateClockwise}
            style={{
              placeContent: "center",
              placeItems: "center",
              width: "100%",
              height: "150%",
              position: "absolute",
              zIndex: "5",
            }}
          />
          <div
            style={{
              backdropFilter: "blur(150px)",
              WebkitBackdropFilter: "blur(150px)",
              width: "100%",
              height: "100%",
              position: "absolute",
              zIndex: "10",
            }}
          ></div>
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              backgroundImage:
                "url(https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png)",
              opacity: "0.1",
              backgroundSize: "64px",
              backgroundRepeat: "repeat",
              zIndex: "12",
            }}
          ></div>
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              zIndex: "15",
            }}
          >
            <h1
              className={playfairDisplay400.className + " text-white text-4xl"}
            >
              The Story behind
            </h1>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                marginTop: "1rem",
              }}
            >
              <img
                style={{
                  height: "35px",
                }}
                src="/images/logo/certopus_white.svg"
                alt="Certopus Logo"
              />
            </div>
          </div>
        </div>
        {/* stats */}
        <div
          style={{
            background: "#F9F9F9",
            display: "flex",
          }}
        >
          <div className={styles.container}>
            {/* divider */}
            <div
              style={{
                width: "100%",
                height: "1px",
                background: "#E8E8E8",
                margin: "24px 0",
              }}
            />
            <h4 className={playfairDisplay.className}>
              Certopus{" "}
              <span
                style={{
                  opacity: "0.3",
                }}
              >
                /Sur-toh-puhs/
              </span>
              {/* speaker icon svg*/}
              <img
                style={{
                  height: "18px",
                  marginLeft: "12px",
                  cursor: "pointer",
                  display: "inline-block",
                  alignItems: "center",
                  opacity: "0.3",
                }}
                onClick={() => {
                  audioRef.current?.play();
                }}
                src="https://ik.imagekit.io/yfetaruyc/image_CLii1yecP.png"
                alt="Speaker Icon"
              />
              <audio
                ref={audioRef}
                src="https://ik.imagekit.io/yfetaruyc/certopus.mp3"
              />
            </h4>
            <p
              style={{
                marginTop: "1rem",
              }}
            >
              While building our solution for streamlining certificate issuance,
              we often wondered what to name it. We discovered that our solution
              provided eight key benefits to organizations. Since it related to
              certificates, "Cert" felt like a natural fit.
              <br />
              We were inspired by the octopus, which has eight arms, and decided
              to use "opus" from "octopus." By combining "Cert" and "opus," we
              created the name Certopus.
              <br />
              <br />
              Certificates + Octopus = Certopus
            </p>
          </div>
        </div>

        {/* mission & vision */}
        <div className="container px-4 py-20 mx-auto">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 md:gap-12">
            <div className="col-span-5 mb-8 sm:col-span-8 lg:col-span-6 xl:col-span-5 xl:col-start-2">
              <p
                className={`${playfairDisplay400.className} text-xl text-gray-700 mb-4`}
              >
                Mission & Vision
              </p>
              <h2
                className={`${playfairDisplay400.className} text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900`}
              >
                To empower individuals globally by providing verified
                certifications that enhance recognition, confidence, and career
                opportunities
              </h2>
            </div>
            <div className="relative col-span-1 col-start-3 row-start-2 my-4 sm:col-start-6 md:col-start-7 lg:col-start-6 lg:my-0">
              <img
                src="/images/icon/direction-arrow.svg"
                alt="arrow"
                className="transform -scale-x-100"
              />
            </div>
            <div className="col-span-4 col-start-2 row-start-3 mb-8 sm:col-span-8 sm:col-start-5 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-7">
              <h2
                className={`${playfairDisplay400.className} text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900`}
              >
                by making certification accessible, customizable, and verifiable
                for all, ensuring that every skill is recognized, celebrated,
                and trusted by employers worldwide.
              </h2>
            </div>
          </div>
        </div>

        {/* Values */}
        <ValuesSection />
        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto mb-16 text-center">
              <h2
                className={`${playfairDisplay.className} text-4xl font-bold text-gray-900 mb-4`}
              >
                Our People
              </h2>
              <p className="text-xl text-gray-600">
                Meet the passionate team behind Certopus. Together, we're
                revolutionizing the way credentials are issued, verified, and
                valued.
              </p>
            </div>

            {/* C-Level Executives */}
            <div className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-3">
              {teamMembers.executives.map((member, index) => (
                <Link href={member.linkedin} key={index} className="group">
                  <div className="flex flex-col items-center transition-transform duration-300 group-hover:transform group-hover:scale-105">
                    <div className="relative mb-6">
                      <img
                        className="object-cover w-48 h-48 rounded-full"
                        src={member.image}
                        alt={member.name}
                      />
                      <div className="absolute bottom-0 right-0 bg-[#032A70] p-2 rounded-full">
                        <FaLinkedinIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <h4
                      className={`${playfairDisplay.className} text-xl font-semibold text-gray-900 mb-1`}
                    >
                      {member.name}
                    </h4>
                    <p className="text-gray-600">{member.role}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Team Members */}
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {teamMembers.team.map((member, index) => (
                <Link href={member.linkedin} key={index}>
                <div key={index} className="flex flex-col items-center">
                  <img
                    className="object-cover w-32 h-32 mb-4 rounded-full"
                    src={member.image}
                    alt={member.name}
                  />
                  <h4
                    className={`${playfairDisplay.className} text-lg font-medium text-gray-900 mb-1`}
                  >
                    {member.name}
                  </h4>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <TryFree />
        <footer className="px-6 mx-auto max-w-7xl" data-aos="fade-up">
          {" "}
          {/* Adjusted to use consistent width */}
          <FooterSeven />
          <CopyRightFive />
        </footer>
      </div>
    </>
  );
}

export default About;

const teamMembers = {
  executives: [
    {
      name: "Vraj Gohil",
      role: "Founder & CEO",
      image: "/images/team/vraj.png",
      linkedin: "https://www.linkedin.com/in/vrajgohil/",
    },
    {
      name: "Khushi Patel",
      role: "Co-Founder", 
      image: "/images/team/khushi.png",
      linkedin: "https://www.linkedin.com/in/khushipatel11",
    },
    {
      name: "Aman Desai",
      role: "Founding Engineer",
      image: "/images/team/aman.png",
      linkedin: "https://in.linkedin.com/in/aman-desai-102b691b1",
    },
  ],
  team: [
    {
      name: "Vira Dhillon",
      role: "Customer Success Specialist",
      image: "https://ik.imagekit.io/yfetaruyc/vira_ucBQUL2rV.png?tr=w-300",
      linkedin: 'https://in.linkedin.com/in/vira-dhillon'
    },
    {
      name: "Anshumi Pandhi",
      role: "Growth & Partnerships Associate",
      image: "https://ik.imagekit.io/yfetaruyc/anshumi_HA_A_cH2_.png?tr=w-300",
      linkedin: "https://www.linkedin.com/in/anshumi-pandhi-1b1350175",
    },
    {
      name: "Khushi Bhatia",
      role: "Senior Content Manager",
      image: "https://ik.imagekit.io/yfetaruyc/kb_duLcRwueS8.png?tr=w-300",
      linkedin: "https://www.linkedin.com/in/khushibhatiadm"
    },
    {
      name: "Kiara Selby",
      role: "Sales & Marketing Specialist",
      image: "https://ik.imagekit.io/yfetaruyc/kiara_3cNFUxCoQ.png?tr=w-300",
      linkedin: "https://www.linkedin.com/in/kiara-selby-3b3b513a5/"
    },
  ],
};

// Update values data with imported icons
const values = [
  {
    title: "Innovation",
    description: "Constantly pushing boundaries and embracing new technologies",
    number: "01",
    highlight: null,
  },
  {
    title: "Integrity",
    description: "Maintaining highest standards of trust and transparency",
    number: "02",
  },
  {
    title: "Impact",
    description: "Creating meaningful change in the certification landscape",
    number: "03",
  },
  {
    title: "Inclusion",
    description: "Ensuring accessibility and equal opportunities for all",
    number: "04",
  },
];

const ValuesSection = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="container px-4 mx-auto">
        <h1
          className={
            "text-[56px] leading-[1.1] mb-6 " + playfairDisplay400.className
          }
        >
          Values.
        </h1>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.number} className="space-y-4">
              <span
                className={
                  "text-6xl text-blue-900 " + playfairDisplay400.className
                }
              >
                {value.number}
              </span>
              <h2
                className={
                  "text-2xl font-medium " + playfairDisplay400.className
                }
              >
                {value.title}
              </h2>
              <p className="leading-relaxed text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
