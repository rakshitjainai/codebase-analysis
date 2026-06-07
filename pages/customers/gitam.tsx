import React, { useEffect, useState } from "react";
import Head from "next/head";
import TryFree from "../../components/badgesLanding/TryFree";
import FooterSeven from "../../components/footer/FooterSeven";
import CopyRightFive from "../../components/footer/CopyRightFive";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import SocialProof from "../../components/home/SocailProof";
import styles from "../../styles/Stories.module.sass";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
});
const playfairDisplay400 = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

import dynamic from "next/dynamic";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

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

function GitamStory(): JSX.Element {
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
          How GITAM University Issued 4,200+ Digital Certificates with Certopus
          | Certopus
        </title>
        <meta
          name="description"
          content="Discover how GITAM University used Certopus to modernize certificate issuance, generating 12K+ web traffic and 1.3K LinkedIn mentions through digital credentials."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/customers/gitam" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="How GITAM University Issued 4,200+ Digital Certificates with Certopus | Certopus"
        />
        <meta
          property="keywords"
          content="Certopus, certopus case study, certopus customer success, certopus review, GITAM University, GITAM certificates, university digital credentials, digital badges, digital credentials case study, academic certificates, digital credentials platform"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/yfetaruyc/gitam-university.jpg"
        />
        <meta
          property="og:description"
          content="Discover how GITAM University used Certopus to modernize certificate issuance, generating 12K+ web traffic and 1.3K LinkedIn mentions through digital credentials."
        />
        <meta
          property="og:site_name"
          content="How GITAM University Issued 4,200+ Digital Certificates with Certopus | Certopus"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/yfetaruyc/gitam-university.jpg"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="How GITAM University Issued 4,200+ Digital Certificates with Certopus | Certopus"
        />
        <meta
          property="twitter:description"
          content="Discover how GITAM University used Certopus to modernize certificate issuance, generating 12K+ web traffic and 1.3K LinkedIn mentions through digital credentials."
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <HeaderLanding />

        <div
          className={styles.heroCard + " " + styles.cardSoftShadow}
          style={
            {
              border: "solid 1px #007367",
              "--soft-shadow-color": "#007367",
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
                src="/images/stories/gitam.svg"
                alt="GITAM University Logo"
              />
            </div>
            <div className={styles.container}>
              <h1 className={styles.landingH1}>
                How GITAM University Issued 4,200+ Digital Certificates with Certopus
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
              GITAM University used Certopus to issue digital certificates for
              academic programs, workshops, and training events. The university
              simplified mass certificate distribution and turned digital
              credentials into a tool for visibility and engagement.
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
                  4.2K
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
                  1.3K
                </h1>
                <h4 className={styles.statSub} style={{ fontSize: "1.4rem" }}>
                  LinkedIn Mentions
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
                  12.03K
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
            University
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            GITAM (Gandhi Institute of Technology and Management) is one of
            India's premier universities with campuses in Visakhapatnam,
            Hyderabad, and Bengaluru. With a vision to transform education
            through innovation and technology, GITAM empowers students with the
            skills and recognition they need to succeed in the modern world.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            The university offers a diverse range of programs and fosters a
            strong culture of achievement, professional development, and
            community engagement. Recognizing the importance of digital
            transformation, GITAM has set out to modernize its certification process
            for student and staff achievements across departments.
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
            As one of India's most active universities in student engagement,
            GITAM University needed to issue thousands of certificates every
            semester for academic programs, training sessions, and campus
            initiatives. The manual process was becoming inefficient,
            time-consuming, and hard to monitor.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
              fontWeight: "600",
            }}
          >
            Here's what they were up against:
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
            <div>
              <p style={{ fontSize: "1.3rem", fontWeight: "600" }}>
                1. Managing large-scale certification events
              </p>
              <p style={{ fontSize: "1.3rem", marginTop: "0.5rem" }}>
                Issuing certificates to thousands of students across multiple
                programs was a logistical hurdle. The team needed a faster, more
                reliable way to handle bulk generation without errors or delays.
              </p>
            </div>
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
            <div>
              <p style={{ fontSize: "1.3rem", fontWeight: "600" }}>
                2. Making achievements visible and verifiable
              </p>
              <p style={{ fontSize: "1.3rem", marginTop: "0.5rem" }}>
                GITAM wanted each certificate to carry real-world value,
                something students could share and employers could instantly
                verify. Traditional PDFs didn't allow for easy sharing or
                validation online.
              </p>
            </div>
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
            <div>
              <p style={{ fontSize: "1.3rem", fontWeight: "600" }}>
                3. Understanding the impact
              </p>
              <p style={{ fontSize: "1.3rem", marginTop: "0.5rem" }}>
                The university had no way to measure how many certificates were
                shared, who engaged with them, or how much visibility they
                generated on social platforms like LinkedIn.
              </p>
            </div>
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
            <div>
              <p style={{ fontSize: "1.3rem", fontWeight: "600" }}>
                4. Keeping the university's identity consistent
              </p>
              <p style={{ fontSize: "1.3rem", marginTop: "0.5rem" }}>
                Every certificate needed to look and feel like it came directly
                from GITAM, not a third-party service. Maintaining a clean,
                professional brand presence was a top priority.
              </p>
            </div>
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
            <h2
              className={playfairDisplay400.className}
              style={{
                maxWidth: "80%",
                textAlign: "center",
                margin: "0 auto",
                fontSize: "1.5rem",
              }}
            >
              "As the Director of University Experience at GITAM University, I'm
              delighted with the exceptional support from the Certopus team
              throughout our digital credential rollout. In a short span, we
              successfully issued over 4,000 certificates to students and
              employees with remarkable efficiency.
              <br />
              <br />
              What stood out most was the strong professional engagement; nearly
              30% of recipients shared their achievements on LinkedIn,
              amplifying GITAM's presence and fostering valuable networking
              opportunities. The seamless process, insightful analytics, and
              responsive support made this collaboration a great success.
              <br />
              <br />
              Certopus has truly helped us enhance how we recognize and
              celebrate achievements across our university community."
            </h2>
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
                src="https://ik.imagekit.io/yfetaruyc/1720660340082_TgIxFpZgQ.jpeg"
                alt="Bharathi Naidu Kakilate"
              />
              <div>
                <h4
                  style={{
                    color: "#ff6e30",
                    fontSize: "1.4rem",
                  }}
                >
                  Bharathi Naidu Kakilate
                </h4>
                <p style={{ fontSize: "1.4rem" }}>
                  Director, University Experience Department, GITAM University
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
            GITAM University chose Certopus as its digital credentialing partner
            for its ease of use, scalability, and analytics-driven approach.
          </p>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
              fontWeight: "600",
            }}
          >
            With Certopus, the university was able to:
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
              <strong>Automate bulk certificate issuance:</strong> What earlier
              took days of manual effort could now be completed in minutes.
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
              <strong>Enable digital sharing and verification:</strong> Every
              certificate could be verified and shared instantly on social
              platforms, helping students showcase their achievements
              authentically.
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
              <strong>Gain actionable insights:</strong> Certopus analytics
              provided data on certificate shares, reach, and engagement,
              helping GITAM measure its digital footprint.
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
              <strong>Maintain strong branding:</strong> The certificates were
              fully customized to reflect GITAM's brand identity, creating a
              consistent and professional look.
            </p>
          </div>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            Since onboarding, Certopus has become an integral part of GITAM's
            recognition ecosystem, helping the university maintain high
            standards of efficiency, engagement, and trust.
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
            The collaboration between GITAM University and Certopus produced
            measurable results:
          </p>

          <div
            style={{
              marginTop: "1rem",
            }}
          >
            <p style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>
              <strong>✓ 4.2K certificates issued</strong>
            </p>
            <p style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>
              <strong>✓ 1.3K LinkedIn mentions</strong>
            </p>
            <p style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>
              <strong>
                ✓ 12.03K web traffic generated through organic sharing
              </strong>
            </p>
          </div>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            By integrating Certopus into its workflow, GITAM transformed
            certificate issuance from a manual administrative task into a
            strategic engagement tool. Students gained a credible way to display
            their achievements, and the university gained visibility and brand
            strength across digital platforms.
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

export default GitamStory;

export async function getStaticProps({ locale }: { locale: string }) {
  // Explicitly typed locale
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
      // Will be passed to the page component as props
    },
  };
}
