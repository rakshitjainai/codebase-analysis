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

const Stroies: React.FC = () => {
  const [showIntercom, setShowIntercom] = useState(false);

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
  const quoteLineStyle = {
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
          What Young Professionals did to generate 107.3k web traffic? |
          Certopus
        </title>
        <meta
          name="description"
          content="Learn how Young Professionals, a leading student network in UK & Ireland, used Certopus, a digital credentials platform, to get 107.3K website visitors and scaled their business in this detailed case study."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/customers/youngprofessionals" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="What Young Professionals did to generate 107.3k web traffic? | Certopus"
        />
        <meta
          property="keywords"
          content="Certopus, certopus case study, certopus customer success, certopus review, young professionals, young professionals case study, young professionals certificates, young professionals certificate, digital credentials, digital badges, digital credentials case study, work experience certificates, webinar certificates, apprenticeship certificates, digital credentials platform"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certotest/young_professionals_case_study_thumbnail_JVpWYAZZD.jpg"
        />
        <meta
          property="og:description"
          content="Learn how Young Professionals, a leading student network in UK & Ireland, used Certopus, a digital credentials platform, to get 107.3K website visitors and scaled their business in this detailed case study."
        />
        <meta
          property="og:site_name"
          content="What Young Professionals did to generate 107.3k web traffic? | Certopus"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certotest/young_professionals_case_study_thumbnail_JVpWYAZZD.jpg"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="What Young Professionals did to generate 107.3k web traffic? | Certopus"
        />
        <meta
          property="twitter:description"
          content="Learn how Young Professionals, a leading student network in UK & Ireland, used Certopus, a digital credentials platform, to get 107.3K website visitors and scaled their business in this detailed case study."
        />
      </Head>
      {showIntercom && <Intercom />}
      <div className="main-page-wrapper font-source-sans-pro">
        <HeaderLanding />

        <div
          className={styles.heroCard + " " + styles.cardSoftShadow}
          style={
            {
              "--soft-shadow-color": "#2598FE",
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
                src="/images/landing/yp.svg"
                alt="Young Professionals Logo"
              />
            </div>
            <div className={styles.container}>
              <h1 className={styles.landingH1}>
                What Young Professionals did to generate <span>107.3k</span> web
                traffic?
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
              Young Professionals issued digital certificates for the
              conferences, webinars, work experience programs, apprenticeships
              using Certopus to certify students. Not only were they able to
              simplify mass certificate issuance but also they were able to
              drive traffic to their website by making their certificates as a
              free referral machine.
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
                <h2
                  className={styles.statNumber}
                  style={{ fontSize: "3.2rem" }}
                >
                  29.9K
                </h2>
                <h4 className={styles.statSub} style={{ fontSize: "1.5rem" }}>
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
                <h2
                  className={styles.statNumber}
                  style={{ fontSize: "3.2rem" }}
                >
                  18.8K
                </h2>
                <h4 className={styles.statSub} style={{ fontSize: "1.5rem" }}>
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
                <h2
                  className={styles.statNumber}
                  style={{ fontSize: "3.2rem" }}
                >
                  107.3K
                </h2>
                <h4 className={styles.statSub} style={{ fontSize: "1.5rem" }}>
                  Web Traffic Generated
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.8rem" }}
          >
            Company
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            Young Professionals is a network that connects students with
            exciting and rewarding career opportunities. Whether you want to
            gain valuable work experience, learn new skills, or find your dream
            job, Young Professionals can help you achieve your goals. Young
            Professionals works with leading employers and organisations to
            offer apprenticeships, internships, mentoring, and training programs
            across various sectors and industries for students. Young
            Professionals is not just a network, it is a platform that enables
            you to discover your passions, develop your potential, and make a
            difference in the world. Young Professionals is the ultimate
            destination for students who want to accelerate their careers.
          </p>
        </div>
        {/* challenge */}

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.8rem" }}
          >
            Challenge
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            Young Professionals being UK and Ireland’s leading student network,
            helps thousands of students to accelerate their careers in
            apprenticeship and work experience programs. To achieve this, they
            need to issue digital certificates for their conferences, work
            experience programs, apprenticeships, webinars, and other events
            that can help students build credibility to get employed. However,
            issuing digital certificates in bulk can be a daunting and tedious
            task, especially when dealing with large numbers of attendees,
            different types of events, and various certificate designs. Young
            Professionals faced the following major pain points during issuing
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Scalability issues:</strong> Young Professionals had to
              issue tens of thousands of certificates every year for their
              various events and programs. This was a huge challenge in terms of
              scalability and cost, as they had to find or build a platform that
              could handle such a volume of certificates without compromising on
              quality, security, or speed.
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Difficulty in verification and sharing:</strong> Young
              Professionals wanted to ensure that their certificates could be
              easily verified and shared by their attendees on social media
              platforms like LinkedIn. However, they faced difficulties in
              complying with important digital credentials standards for their
              verifiability. They also had no way to track or measure the reach
              and impact of their certificates across various platforms or
              networks.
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Branding:</strong> Young Professionals felt finding a
              platform that could help them issue certificates with their own
              branding and host them on their own website as a challenge as
              available solutions offered white-labelling to a certain extent
              only. They wanted the certificates to look like a native part of
              their website and not like a third-party service they relied on.
              They also wanted the certificates to look as professional as
              possible.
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
            <h4
              className={playfairDisplay400.className}
              style={{
                maxWidth: "82%",
                textAlign: "center",
                margin: "0 auto",
                fontSize: "1.5rem",
              }}
            >
              “We have been working with Certopus for a few years and have been
              so impressed with their certificate issuing platform. We run many
              events and work experience programmes for students and it's great
              to easily issue certificates on mass scale at once to our students
              which they in turn share on LinkedIn and use on their resumes. Raj
              and his team are highly responsive and support us whenever we need
              this.”
            </h4>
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
                  height: "85px",
                  width: "85px",
                  borderRadius: "50%",
                  marginRight: "1rem",
                  backgroundColor: "#ff6e30",
                }}
                src="/images/stories/dan.png"
                alt="Dan Miller"
              />
              <div>
                <h4
                  style={{
                    color: "#ff6e30",
                    fontSize: "1.5rem",
                  }}
                >
                  Dan Miller
                </h4>
                <p style={{ fontSize: "1.3rem" }}>Founder and CEO</p>
              </div>
            </div>
          </div>
        </div>

        {/* solution */}

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.8rem" }}
          >
            Solution
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            Young Professionals was able to recognize Certopus as an ideal
            solution due to it's ability to handle high-volume certificate
            issuance seamlessly. Additionally, Certopus empowered them to host
            certificates directly on their website with customizable branding,
            aligning perfectly with Young Professionals' requirements. Since
            onboarding in 2022, they continued using Certopus and getting
            desirable returns like:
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Effortless certificate issuance:</strong> Certopus
              streamlines the certificate issuance process, enabling Young
              Professionals to manage thousands of certificates efficiently and
              effortlessly. The process which took days now takes a few minutes.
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Enhanced accessibility:</strong> Certificates are readily
              accessible on the Young Professionals website, providing
              convenient access for certificate holders. Young Professionals
              don't have to worry about balancing the load for the certificate
              web pages.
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>Strong brand identity:</strong> Customizable branding
              options within Certopus ensure certificates seamlessly reflect
              Young Professionals' unique brand identity with highest degree of
              white-labelling.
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
            <p
              style={{
                fontSize: "1.2rem",
              }}
            >
              <strong>High satisfaction:</strong> The combined benefits of
              efficiency, accessibility, and brand consistency have led to high
              satisfaction for Young Professionals, prompting them to continue
              their partnership with Certopus.
            </p>
          </div>
        </div>

        {/* impact */}

        <div className={styles.container}>
          <h4
            className={playfairDisplay.className}
            style={{ fontSize: "1.8rem" }}
          >
            Impact
          </h4>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            Young Professionals leveraged Certopus to streamline their
            certificate issuance process and enhance student engagement. The
            results speak volumes: 29.9K certificates issued, with 18.8K
            students mentioning Young Professionals on their LinkedIn profiles.
            This showcased Young Professionals' value proposition to a wider
            audience, attracting 107.3K high-intent website visitors.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            In essence, Certopus transformed Young Professionals' certificate
            issuance process from a manual burden into a streamlined, efficient
            system. By ensuring accessibility and brand consistency, Certopus
            empowered Young Professionals to deliver a more professional and
            user-friendly experience for their certificate holders, ultimately
            contributing to their overall success.
          </p>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "1.2rem",
            }}
          >
            This is an example of one of a Young Professionals' white-labelled
            certificate issued using Certopus.
          </p>
          <img
            style={{
              width: "50%",
              margin: "1rem auto",
            }}
            src="/images/stories/young_professionals_whitelabelled_credential.webp"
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
      </div>
    </>
  );
};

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