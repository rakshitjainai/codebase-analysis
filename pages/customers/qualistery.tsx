import React, { useEffect, useState } from "react";
import Head from "next/head";
import TryFree from "../../components/badgesLanding/TryFree";
import FooterSeven from "../../components/footer/FooterSeven";
import CopyRightFive from "../../components/footer/CopyRightFive";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import SocialProof from "../../components/home/SocailProof";
import styles from "../../styles/Stories.module.sass";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });
const playfairDisplay400 = Playfair_Display({
  subsets: ["latin"],display: "swap",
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
        <title>How Qualistery got 4.2k mentions on LinkedIn? | Certopus</title>
        <meta
          name="description"
          content="Learn how Qualistery, an educational organization in pharma space, used Certopus, a digital credentials platform, to generate 4.2k mentions on LinkedIn and boost their brand awareness in this detailed case study."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/customers/qualistery" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="How Qualistery got 4.2k mentions on LinkedIn? | Certopus"
        />
        <meta
          property="keywords"
          content="Certopus, certopus case study, certopus customer success, certopus review, qualistery, qualistery case study, qualistery certificates, qualistery certificate, digital credentials, digital badges, digital credentials case study, gmp certificates, digital credentials platform"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/yfetaruyc/certopus-qualistery-case-study.png"
        />
        <meta
          property="og:description"
          content="Learn how Qualistery, an educational organization in pharma space, used Certopus, a digital credentials platform, to generate 4.2k mentions on LinkedIn and boost their brand awareness in this detailed case study."
        />
        <meta
          property="og:site_name"
          content="How Qualistery got 4.2k mentions on LinkedIn? | Certopus"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/yfetaruyc/certopus-qualistery-case-study.png"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="How Qualistery got 4.2k mentions on LinkedIn? | Certopus"
        />
        <meta
          property="twitter:description"
          content="Learn how Qualistery, an educational organization in pharma space, used Certopus, a digital credentials platform, to generate 4.2k mentions on LinkedIn and boost their brand awareness in this detailed case study."
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <HeaderLanding />

        <div
          className={styles.heroCard + " " + styles.cardSoftShadow}
          style={
            {
              border: "solid 1px #57CC99",
              "--soft-shadow-color": "#57CC99",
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
                src="/images/landing/qualistery.svg"
                alt="Qualistery Logo"
              />
            </div>
            <div className={styles.container}>
              <h1 className={styles.landingH1}>
                How Qualistery got <span>4.2k mentions</span> on LinkedIn using
                Certopus<span>.</span>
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
              Qualistery issued digital certificates for the webinars using
              Certopus to certify attendance of the webinar attendees, making
              the process seamless and derive marketing value from certificates.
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
                  8.7k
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
                  4.2k
                </h1>
                <h4 className={styles.statSub} style={{ fontSize: "1.4rem" }}>
                  LinkedIn mentions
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
                  21.6k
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
            Qualistery is a leading provider of GMP webinars and courses for
            pharma professionals who want to stay updated with the latest
            regulations and best practices in the industry. By joining
            Qualistery’s free and live online events, you can learn from top
            experts in the field of Good Manufacturing Practices (GMP) and
            connect with other like-minded professionals. Whether you are
            looking for an introduction to GMP, a refresher course, or a deep
            dive into a specific topic, Qualistery has something for you. You
            can also request customized training sessions for your company or
            organization. Qualistery’s mission is to make high-quality GMP
            education free and accessible worldwide, so that you can produce
            safe and effective drugs for your customers.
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
            As Qualistery aims to deliver high-quality and engaging GMP
            education that is compliant with current regulations and best
            practices. To achieve this, they need to issue digital certificates
            for their webinars that are verifiable, secure, and easy to access,
            maintain, and share. However, issuing digital certificates in bulk
            can be a challenging and time-consuming task, especially when
            dealing with different platforms, formats, and designs. Qualistery
            GmbH faced the following major pain points during issuing
            certificates in bulk:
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
              <strong>Manual and error-prone process:</strong> Qualistery GmbH
              had to manually design, generate, and send certificates to each
              attendee after every webinar. This was prone to human errors, such
              as typos, incorrect information, or missing certificates. It also
              required a lot of time and resources, which could have been used
              for other core activities.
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
              <strong>Lack of branding and customization:</strong> Qualistery
              GmbH wanted to showcase their brand and reputation on their
              certificates, as well as provide a personalized and memorable
              experience for their attendees. However, they had limited options
              to customize and brand their certificates, as developing a custom
              solution is costly and time-consuming to develop and maintain.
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
              <strong>Difficulty in verification and sharing:</strong>{" "}
              Qualistery GmbH wanted to ensure that their certificates were
              authentic and credible, and that they could be easily verified and
              shared by their attendees on social media platform like LinkedIn.
              It was difficult to comply with important digital credentials
              standard for their verifiability. They also had no way to track or
              measure the reach and impact of their certificates across various
              platforms or networks.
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
              “As an education provider for the pharmaceutical industry, we need
              to issue high-quality and traceable certificates. Certopus allows
              us to do it easily and efficiently.”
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
                src="/images/stories/yan.png"
                alt="Yan Kugel"
              />
              <div>
                <h4
                  style={{
                    color: "#ff6e30",
                    fontSize: "1.4rem",
                  }}
                >
                  Yan Kugel
                </h4>
                <p style={{ fontSize: "1.4rem" }}>Director, Qualistery</p>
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
            After experiencing the pain points of issuing digital certificates
            in bulk, Qualistery decided to look for a better solution that would
            simplify their process, enhance their brand, and increase their
            customer satisfaction. They started to explore various options for
            digital credentialing platforms that would suit their needs and
            goals. They wanted a solution that would offer the following
            features:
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
              <strong>User-friendly design and customization:</strong>{" "}
              Qualistery wanted to create stunning and professional-looking
              certificates that would reflect their brand identity and values.
              They also wanted to personalize their certificates for each
              attendee and webinar, and have the flexibility to use their own
              designs or templates.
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
              <strong>Bulk generation and automation:</strong> Qualistery wanted
              to save time and resources by automating their certificate
              issuance process. They wanted to generate and send certificates to
              hundreds of attendees in minutes, without any manual intervention
              or errors. They also wanted to integrate their certificate
              issuance with their existing tools and platforms, such as their
              LMS and webinar software.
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
              <strong>White-labeled branded experience:</strong> Qualistery
              wanted to showcase their certificates on their own website, with
              their own domain and logo. They wanted to build trust and
              recognition as white-labeled certificates looks like a native part
              of their own website.
            </p>
          </div>

          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.3rem",
            }}
          >
            After reviewing several digital credentialing platforms, Qualistery
            found that Certopus was the best fit for their requirements.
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
            By opting for Certopus, Qualistery has transformed their digital
            credentialing process and achieved remarkable results. With
            Certopus, Qualistery has not only improved their operational
            efficiency and reduced their costs, but also increased their
            customer satisfaction and retention. They have received positive
            feedback from their attendees and learners, who have appreciated the
            quality and value of their certificates. They have also seen a boost
            in their online visibility and reputation, as their certificates
            have generated more traffic and engagement to their website and
            social media channels.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.4rem",
            }}
          >
            This is an example of one of a Qualistery’s white-labelled
            certificate issued using Certopus.
          </p>
          <img
            style={{
              width: "50%",
              margin: "1rem auto",
            }}
            src="/images/stories/qualistery_whitelabel.webp"
            alt="Certopus Whitelabel"
          />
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