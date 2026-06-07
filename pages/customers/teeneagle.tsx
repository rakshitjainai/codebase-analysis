import React, { useEffect, useState } from "react";
import Head from "next/head";
import TryFree from "../../components/badgesLanding/TryFree";
import FooterSeven from "../../components/footer/FooterSeven";
import CopyRightFive from "../../components/footer/CopyRightFive";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import SocialProof from "../../components/home/SocailProof";
import styles from "../../styles/Stories.module.sass";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });
const playfairDisplay400 = Playfair_Display({
  subsets: ["latin"],
  weight: "400",
});

import dynamic from "next/dynamic";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Link from "next/link";

const Intercom = dynamic(() => import("../../elements/intercom"), {
  ssr: false,
});
interface QuoteLineStyle {
  width: string;
  minWidth: string;
  maxWidth: string;
  background: string;
  marginRight: string;
}

function Stroies(): JSX.Element {
  const [showIntercom, setShowIntercom] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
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
  const quoteLineStyle: QuoteLineStyle = {
    width: "2px",
    minWidth: "2px",
    maxWidth: "2px",
    background: "#ff6e30",
    marginRight: "1rem",
  };

  return (
    <>
      <Head>
        <title>
          How TeenEagle Certifies 12,000+ STUDENTS with Certopus Pathways? |
          Certopus
        </title>
        <meta
          name="description"
          content="Learn how Teeneagle, an English language skills competition, a digital credentials platform, to award 12,000+ students through seamless integration, automation, and robust security. "
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/customers/teeneagle" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="How TeenEagle Certifies 12,000+ STUDENTS with Certopus Pathways? | Certopus"
        />
        <meta
          property="keywords"
          content="Certopus, certopus case study, certopus customer success, certopus review, teeneagle, teeneagle case study, teeneagle certificates, teeneagle certificate, digital credentials, digital badges, digital credentials case study, gmp certificates, digital credentials platform"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/yfetaruyc/teeneagle.jpg"
        />
        <meta
          property="og:description"
          content="Learn how Teeneagle, an English language skills competition, a digital credentials platform, to award 12,000+ students through seamless integration, automation, and robust security. "
        />
        <meta
          property="og:site_name"
          content="How TeenEagle Certifies 12,000+ STUDENTS with Certopus Pathways? | Certopus"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/yfetaruyc/teeneagle.jpg"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="How TeenEagle Certifies 12,000+ STUDENTS with Certopus Pathways? | Certopus"
        />
        <meta
          property="twitter:description"
          content="Learn how Teeneagle, an English language skills competition, a digital credentials platform, to award 12,000+ students through seamless integration, automation, and robust security. "
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <HeaderLanding />

        <div
          className={styles.heroCard + " " + styles.cardSoftShadow}
          style={
            {
              border: "solid 1px #00ABCD",
              "--soft-shadow-color": "#00ABCD",
            } as React.CSSProperties
          }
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
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <img
                style={{
                  height: "35px",
                }}
                src="/images/logo/certopus_white.svg"
                alt="Certopus Logo"
              />
              <span
                className={styles.landingH1}
                style={{
                  margin: "0 16px",
                }}
              >
                x
              </span>
              <img
                style={{
                  height: "50px",
                }}
                src="/images/stories/teeneagle.svg"
                alt="Teeneagle Logo"
              />
            </div>
            <div className={styles.container}>
              <h1 className={styles.landingH1}>
                How TeenEagle Certifies <span>12,000+ students</span> with
                Certopus Pathways?
              </h1>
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
            <h4
              className={playfairDisplay.className}
              style={{ fontSize: "1.7rem" }}
            >
              TL;DR
            </h4>

            <h4
              style={{
                marginTop: "16px",
                fontSize: "1.5rem",
              }}
            >
              TeenEagle is an English language skills competition, with the goal
              of giving every student globally the chance to stand out and test
              their skills.
            </h4>
            <div className={styles.spacer} />

            {/* row for numbers */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flex: "1",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minWidth: "200px",
                }}
              >
                <h1 className={styles.statNumber} style={{ fontSize: "3rem" }}>
                  12.7k
                </h1>
                <h4 className={styles.statSub} style={{ fontSize: "1.4rem" }}>
                  Credentials Issued
                </h4>
              </div>
              <div
                style={{
                  display: "flex",
                  flex: "1",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minWidth: "200px",
                }}
              >
                <h1 className={styles.statNumber} style={{ fontSize: "3rem" }}>
                  31.13K
                </h1>
                <h4 className={styles.statSub} style={{ fontSize: "1.4rem" }}>
                  Web Traffic Generated
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.spacer}></div>
        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.7rem" }}
          >
            Company
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            TeenEagle is a UK-based English language skills competition
            empowering students worldwide to showcase their talents. With a
            mission to provide equitable opportunities for learners to test
            their abilities, TeenEagle has become a trusted platform for
            thousands of participants across the globe.
          </p>
        </div>
        {/* challenge */}

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.7rem" }}
          >
            Challenge
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            As a global English language skills competition serving thousands of
            students worldwide, TeenEagle faced significant challenges in
            managing, distributing, and verifying credentials at scale. With
            participants from diverse educational institutions and regions, they
            needed a solution that could seamlessly integrate with their
            Learning Management System while maintaining credibility. TeenEagle
            encountered the following major pain points when trying to certify
            their 12,000+ students:
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.3rem" }}>
              <strong>Scale and complexity:</strong> Managing credentials for
              thousands of participants across multiple competition levels and
              categories created enormous administrative overhead. Their
              existing manual process couldn't efficiently handle the volume of
              certificates needed for regional finalists, national winners, and
              participation acknowledgments.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.3rem" }}>
              <strong>LMS integration challenges:</strong> TeenEagle needed a
              seamless connection between their learning management system and
              credential issuance process. Their existing solution couldn't
              automatically generate appropriate credentials based on student
              performance data, leading to delays and disconnected systems.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.2rem" }}>
              <strong>Credential value and recognition:</strong> As an
              international competition, TeenEagle needed to ensure their
              credentials carried meaningful weight for students' academic
              portfolios and university applications. Their previous
              certificates lacked verification mechanisms and professional
              presentation, limiting their value for participants' future
              opportunities.
            </p>
          </div>
        </div>

        {/* quote */}
        <div
          style={{
            background: "#ff6e3010",
            display: "flex",
            padding: "2rem 0",
          }}
        >
          <div className={styles.container}>
            <h3
              className={playfairDisplay400.className}
              style={{
                maxWidth: "80%",
                textAlign: "center",
                margin: "0 auto",
                fontSize: "2.2rem",
              }}
            >
              “Certopus streamlined TeenEagle’s certification process, offering
              flexibility, security, and efficiency. Their user-friendly
              platform reduced admin tasks, ensured accuracy, and boosted
              credibility. We highly recommend Certopus for any organization
              seeking a reliable, scalable certificate management solution with
              excellent support.”
            </h3>
            {/* avatar with name and title */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                margin: "2rem auto",
                marginBottom: "0",
              }}
            >
              <img
                style={{
                  height: "70px",
                  width: "70px",
                  borderRadius: "50%",
                  marginRight: "1rem",
                }}
                src="https://ik.imagekit.io/yfetaruyc/cassy_mZYYe5uky.jpg"
                alt="Cassy"
              />
              <div>
                <h4
                  style={{
                    color: "#ff6e30",
                    fontSize: "1.4rem",
                  }}
                >
                  Cassy
                </h4>
                <p style={{ fontSize: "1.4rem" }}>
                  Director of Partnership, Teeneagle
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* solution */}
        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.7rem" }}
          >
            Solution
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            After experiencing the challenges of managing credentials for their
            international language competition, TeenEagle sought a solution that
            could handle their scale while maintaining quality and streamlining
            operations. They needed a digital credentialing platform with
            specific capabilities to address their unique requirements:
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.4rem" }}>
              <strong>Seamless LMS integration:</strong> TeenEagle needed a
              solution that could connect directly with their Learning
              Management System to automatically issue credentials based on
              competition results. This integration would eliminate manual data
              transfers and ensure that the right certificates were generated
              for each achievement level and competition category.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.4rem" }}>
              <strong>Scalable credential issuance:</strong> With over 12,000
              participants annually, TeenEagle needed a platform capable of bulk
              generation and distribution without compromising quality or
              personalization. The system needed to handle multiple credential
              types—from participation certificates to regional finalist and
              global winner recognitions—while maintaining consistent branding.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              marginTop: "1rem",
            }}
          >
            <div style={quoteLineStyle} />
            <p style={{ fontSize: "1.4rem" }}>
              <strong>Verification and credibility:</strong> As an international
              competition whose credentials would be used for academic
              portfolios and university applications, TeenEagle required robust
              verification mechanisms. They needed a solution that would provide
              tamper-proof credentials with blockchain verification to ensure
              authenticity and build trust with educational institutions
              worldwide.
            </p>
          </div>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            After evaluating several digital credentialing platforms, TeenEagle
            selected Certopus Pathways as their solution, particularly for its
            powerful API integration capabilities and credential management
            system designed for educational competitions.
          </p>
        </div>

        {/* impact */}

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.7rem" }}
          >
            Impact
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            TeenEagle leveraged Certopus to streamline its certification process
            and enhance participant engagement. The results speak volumes: 12.7K
            certificates issued and 31.1K web traffic generated through
            dedicated white-labeled pages. This amplified TeenEagle’s visibility
            as a global leader in language education, attracting high-intent
            visitors and fostering trust among students and institutions. In
            essence, Certopus transformed TeenEagle’s certification process from
            a manual burden into a streamlined, secure, and scalable system. By
            automating workflows and ensuring brand consistency, Certopus
            empowered TeenEagle to deliver professional, error-free certificates
            effortlessly. This not only elevated the competition’s credibility
            but also freed resources to focus on growth and innovation, driving
            long-term success in empowering students worldwide.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.4rem",
            }}
          >
            An example of one of a{" "}
            <Link
              className="text-blue-500 hover:underline"
              href="https://certificate.teeneagle.org/credentials"
            >
              Teeneagle's white-labelled certificate pathway
            </Link>{" "}
            issued using Certopus.
          </p>
        </div>

        <SocialProof />

        <TryFree />
        <div className="max-w-7xl mx-auto px-6" data-aos="fade-up">
          {" "}
          {/* Adjusted to use consistent width */}
          <FooterSeven />
          <CopyRightFive />
        </div>

        {/* /.lg-container */}
      </div>
    </>
  );
}

export default Stroies;

export async function getStaticProps({ locale }: { locale: string }) {
  // Explicitly typed locale
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
      // Will be passed to the page component as props
    },
  };
}
