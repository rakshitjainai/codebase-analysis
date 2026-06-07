import React, { useEffect, useRef, useState } from "react";
import { Slider } from "@mui/material";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PricingMonthly, {
  PricingCard,
} from "../components/pricing/pricing-four/PricingMonthly.tsx";
import PricingYearly from "../components/pricing/pricing-four/PricingYearly.tsx";
import Head from "next/head";
import FooterSeven from "../components/footer/FooterSeven.tsx";
import CopyRightFive from "../components/footer/CopyRightFive.tsx";
import HeaderLanding from "../components/header/landing/HeaderLanding.tsx";
import LandingSolidCard from "../components/home/LandingSolidCard.tsx";
import SocialProof from "../components/home/SocailProof.jsx";
import { Playfair_Display } from "next/font/google";
import styles from "../styles/Pricing.module.sass";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import Faq from "../components/pricing/Faq.js";
import { Tile } from "../components/home/Testimonials.jsx";
import BrandTwo from "../components/brand/BrandTwo.jsx";
import constants from "../elements/constants.js";
import dynamic from "next/dynamic";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import { Price, PricingContentItem } from "./types";
import Link from "next/link";
import { Button } from "@/components/ui/button.tsx";
import BlackFridayBanner from "@/components/blackfriday-banner/BlackFridayBanner.tsx";

const Intercom = dynamic(() => import("../elements/intercom.js"), {
  ssr: false,
});

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "600" });

const generalContentTooltip = [
  "Number of certificates/badges you can issue.",
  "Number of events i.e. groups of certificates/badges you can create.",
  "A recipient-end functionality where your recipient can access their credentials from a unified wallet.",
  "Ability to create visual learning pathways that can bring an essence of gamification to your courses.",
  "Dedicated pages where you can promote offered certificates and badges programs",
  "Manage your workforce with verified skill insights",
];

const designContent = [
  ["Template library", true, true, true],
  ["Certificate builder", true, true, true],
  ["Badge builder", true, true, true],
  ["Custom designs", true, true, true],
  ["Dynamic QR code", true, true, true],
  ["Custom variables", true, true, true],
  ["Certopus AI", true, true, true],
];

const designContentTooltip = [
  "Access to professionally designed templates library for certificate and badges.",
  "Access to user-friendly design tools to design beautiful certificates.",
  "Access to user-friendly design tools to design beautiful badges.",
  "Ability to use your own templates or custom designs.",
  "Ability to put a unique QR code on each certificate for verifiability & accessibility.",
  "Ability to create your custom attributes/variable fields.",
  "Ability to generate designs for your certificates and badges with help of Artificial Intelligence (AI).",
];

const issuanceContent = [
  ["Bulk upload via sheets", true, true, true],
  ["API key", false, "Add-On", true],
  ["Integrations", false, true, true],
];

const issuanceContentTooltip = [
  "Ability to bulk import recipient data using CSV/Excel sheet.",
  "Access to API key to use Certopus API.",
  "Access to no-code integrations to thousands of applications.",
];

const emailingContent = [
  ["Mass personalized emails", true, true, true],
  ["Custom email content", true, true, true],
  ["Custom SMTP", true, true, true],
  ["Resend emails", true, true, true],
  ["Email tracking", true, true, true],
  ["Advanced email editor", false, "Add-On", true],
];

const emailingContentTooltip = [
  "Ability to send personalized credential delivery emails in mass.",
  "Ability to customize credential delivery email content.",
  "Ability to send emails from your email server / email address instead of default Certopus email.",
  "Ability to resend credential delivery emails.",
  "Ability to track credential delivery emails in real time.",
  "Ability to use custom HTML email templates as well as drag and drop email editor.",
];

const brandingContent = [
  ["Header logo", true, true, true],
  ["Footer social media links", true, true, true],
  ["Branded QR codes", false, "Add-On", true],
  ["Custom domain", false, "Add-On", true],
  ["Branded user wallets", false, "Add-On", true],
  ["Branded verification page", false, "Add-On", true],
  ["Custom code", false, "Add-On", true],
  ["Custom motion graphics", false, "Add-On", true],
  ["Custom CTA", false, "Add-On", true],
];

const brandingContentTooltip = [
  "Ability to put your organization's logo in the header of credential page.",
  "Ability to display your social media links in footer of credential pages.",
  "Ability to brand QR codes by embedding your logo in QR codes.",
  "Ability to host credentials pages on your website with help of CNAME.",
  "Ability to white-label public view of user wallets.",
  "Ability to host verification page on your website with your branding so any 3rd party can verify credentials from your website instead of Certopus verification portal.",
  "Ability to embed custom JavaScript code to your credentials and verification pages.",
  "Ability to use custom motion graphics that run behind the credentials for aesthetics.",
  "Opportunity to promote your programs on your verification portal with a custom Call-To-Action button.",
];

const credentialManagementContent = [
  ["Categories within event", true, true, true],
  ["Bulk PDF export", true, true, true],
  ["Set expiry date", true, true, true],
  ["Custom filters", true, true, true],
  ["Deletion & Revoking", true, true, true],
  ["Role-based access", false, false, true],
];

const credentialManagementContentTooltip = [
  "Ability to have multiple designs within event for different categories of recipients.",
  "Ability to export high quality pdf certificates in bulk.",
  "Ability to set validity period / expiry date for your digital credentials.",
  "Ability to sort credentials using custom filters.",
  "Ability to revoke issued digital credentials to make them void.",
  "Ability to allocate necessary permissions to team members for co-working.",
];

const socialContent = [
  ["LinkedIn credentials", true, true, true],
  ["Social media sharing", true, true, true],
  ["LinkedIn job hunting", true, true, true],
  ["Social media analytics", false, false, true],
];

const socialContentTooltip = [
  "One click adding of credentials on LinkedIn along with auto-tagging your LinkedIn company page as issuer.",
  "Easy social media sharing buttons on credentials page to encourage recipients to showcase their earned credentials on their social media accounts.",
  "Integration with the world's largest professional network so certified users can easily carry out job hunting based on associated skills.",
  "Get granular insights on where your digital credentials are getting shared.",
];

const securityContent = [
  ["Verified issuer blue tick", false, true, true],
  ["Tamper-proof certificates", true, true, true],
  ["W3C Verifiable Credentials", true, true, true],
  ["Polygon ID", true, true, true],
  ["Open Badges 2.0 & 3.0", true, true, true],
  ["GDPR Compliance", true, true, true],
  ["Secure Data Storage", true, true, true],
];

const securityContentTooltip = [
  "Display a blue tick next to your organization name signifying you are a verified credential issuer.",
  "Ability to issue highly secure digital credentials with Certopus’ advanced-to-blockchain technology.",
  "Ability to issue W3C compliant verifiable credentials.",
  "Ability to issue credentials on Polygon ID.",
  "Comply with the industry standard of digital badging.",
  "Comply with Europe’s GDPR laws.",
  "Securely store your data on AWS servers.",
];

const supportContent = [
  ["Self Serve Knowledgebase", true, true, true],
  ["Email Support", true, true, true],
  ["Live Chat Support", true, true, true],
  ["White-Glove Onboarding", false, false, true],
  ["Strategy Consultation", false, false, true],
];

const supportContentTooltip = [
  "Access to support articles on our Certopus knowledgebase.",
  "Access to email support via support@certopus.com.",
  "Access to live chat support.",
  "Enjoy a personalized and guided onboarding experience with our dedicated customer success team.",
  "Get on a call with experts to plan and execute digital credentialing strategy best suited for your organization.",
];

const sharedMonthlyMarks = [
  { value: 0, label: "50", limit: 50 },
  { value: 1, label: "100", limit: 100 },
  { value: 2, label: "250", limit: 250 },
  { value: 3, label: "1K", limit: 1000 },
  { value: 4, label: "2K", limit: 2000 },
  { value: 5, label: "5K", limit: 5000 },
];

const sharedAnnualMarks = [
  { value: 0, label: "250", limit: 250 },
  { value: 1, label: "1K", limit: 1000 },
  { value: 2, label: "3K", limit: 3000 },
  { value: 3, label: "6K", limit: 6000 },
  { value: 4, label: "12K", limit: 12000 },
  { value: 5, label: "24K", limit: 24000 },
];

// Add interfaces for the key data structures
interface SliderValue {
  text: string;
  value: number;
  limit: number;
}

interface SliderState {
  [key: number]: SliderValue;
}

// In the Pricing function, destructure onSliderChange from props
interface PricingProps {
  onSliderChange?: (value: { [key: number]: Price }) => void; // Match the expected type
}

function Pricing({ onSliderChange }: PricingProps) {
  const stickyHeader = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(0);
  const [tabIndex, setTabIndex] = useState<number>(1);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [showIntercom, setShowIntercom] = useState<boolean>(false);
  const { t } = useTranslation(["pricing"]);
  const [sliderValue, setSliderValue] = useState<SliderState>({
    0: { text: "29.99", value: 1, limit: 50 },
    1: { text: "74.99", value: 1, limit: 50 },
  });
  const [globalSliderIndex, setGlobalSliderIndex] = useState(0);

  const handleGlobalSliderChange = (e: any, newValue: number | number[]) => {
    const val = newValue as number;
    setGlobalSliderIndex(val);
  };
  const generalContentMonthly = [
    [
      "Credentials",
      "50",
      `${sliderValue[0].limit} / month`,
      `${sliderValue[1].limit} / month`,
    ],
    ["Events", "2", "5 / month", "10 / month"],
    ["Crendential Wallet", true, true, true],
    ["Learning Pathways", false, "Add-On", true],
    ["Landing Pages", false, false, true],
    ["Workforce Management", false, "Add-On", true],
  ];
  const generalContentAnnual = [
    [
      "Credentials",
      "50",
      `${sliderValue[0].limit} / year`,
      `${sliderValue[1].limit} / year`,
    ],
    ["Events", "2", "60 / year", "Unlimited"],
    ["Crendential Wallet", true, true, true],
    ["Learning Pathways", false, "Add-On", true],
    ["Landing Pages", false, false, true],
    ["Workforce Management", false, "Add-On", true],
  ];
  useEffect(() => {
    const currentHeight = stickyHeader.current?.offsetHeight ?? 0;
    if (headerHeight !== currentHeight) {
      setHeaderHeight(currentHeight);
    }
    
    let initialOffset = stickyHeader.current?.offsetTop ?? 0;
    const changeBackground = () => {
      var currentHeaderHeight = stickyHeader.current?.offsetHeight;
      // removed continuous setting of headerHeight to avoid render thrashing during scroll
      var priceTable = document.getElementById("pricing-table");
      if (stickyHeader.current && stickyHeader.current.offsetTop > 100) {
        initialOffset = stickyHeader.current.offsetTop;
      }
      if (
        window.scrollY > initialOffset - 90 &&
        window.scrollY <
          (tableRef.current?.offsetHeight ?? 0) +
            (currentHeaderHeight || headerHeight) +
            initialOffset -
            90
      ) {
        priceTable?.classList.add(styles.sticky);
      } else {
        priceTable?.classList.remove(styles.sticky);
      }

      if (window.scrollY > 5) {
        setShowIntercom((prev) => {
          if (!prev) return true;
          return prev;
        });
      }
    };

    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, [headerHeight]);
  return (
    <div className="pt-[70px] overflow-hidden font-source-sans-pro">
      <Head>
        <title>{t("title")}</title>
        <meta name="description" content={t("description")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/pricing" />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content={t("title")} />
        <meta property="keywords" content={t("keywords")} />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp?updatedAt=1676895856803"
        />
        <meta property="og:description" content={t("description")} />
        <meta property="og:site_name" content={t("title")} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp?updatedAt=1676895856803"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta property="twitter:title" content={t("title")} />
        <meta property="twitter:description" content={t("description")} />
        <link rel="canonical" href="https://certopus.com/pricing"></link>
      </Head>
      {showIntercom && <Intercom />}
      {/* End Page SEO Content */}
      
      {/* Black Friday Banner */}
      {/* <BlackFridayBanner /> */}
      
      <HeaderLanding />
      <h3
        className={styles.landingH3 + " " + playfairDisplay.className}
        
      >
        <span>{t("plans")}</span> & <span>{t("pricing")}</span>
      </h3>
      <p
        style={{
          textAlign: "center",
          fontWeight: "600",
          marginTop: "16px",
        }}
      >
        {t("tagline")}
      </p>

      <ul
        className={` ${styles.mobileColumn}`}
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "24px",
          marginBottom: "24px",
          color: "var(--muted-foreground)"
        }}
      >
        {[t("freePlan"), t("transparentPricing"), t("hiddenFees")].map(
          (item, i) => {
            return (
              <div
                key={`pricing-feature-${i}`}
                style={{
                  paddingRight: "26px",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/images/icon/76.svg"
                  style={{
                    display: "inline",
                    marginRight: "16px",
                    maxWidth: "24px",
                  }}
                  alt="check-icon"
                ></img>
                {item}
              </div>
            );
          }
        )}
      </ul>

      <Tabs selectedIndex={tabIndex} onSelect={(index: number) => setTabIndex(index)}>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-14 w-full max-w-[900px] mx-auto px-4 pt-4 pb-2 lg:pb-6">
          
          <TabList
            className="nav nav-tabs pricing-nav-three m-0 border-0 shadow-sm rounded-full bg-slate-50 p-1 flex-shrink-0 transition-all"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "4px",
              boxShadow: "0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.04)",
            }}
          >
            <Tab 
               className={`cursor-pointer px-6 py-2.5 rounded-full font-semibold transition-all ${tabIndex === 0 ? "bg-[#011E53] text-white shadow-sm text-xs tracking-wide" : "text-slate-600 hover:bg-slate-200 text-xs tracking-wide"}`}
               style={{ border: "none", outline: "none" }}
            >
              {t("monthly")}
            </Tab>
            <Tab 
              className={`relative cursor-pointer px-6 py-2.5 rounded-full font-semibold transition-all flex items-center gap-2 ${tabIndex === 1 ? "bg-[#011E53] text-white shadow-sm text-xs tracking-wide" : "text-slate-600 hover:bg-slate-200 text-xs tracking-wide"}`}
              style={{ border: "none", outline: "none" }}
            >
              {t("annual")}
              <div
                className="absolute -top-3 -right-4 shadow-sm border border-yellow-200 font-bold"
                style={{
                  fontSize: "10px",
                  lineHeight: "14px",
                  color: "#92400E",
                  padding: "4px 10px",
                  backgroundColor: "#FEF3C7",
                  borderRadius: "50px",
                  whiteSpace: "nowrap",
                  letterSpacing: "0.2px"
                }}
              >
                {t("twoMonthsFree")}
              </div>
            </Tab>
          </TabList>

          <div className="w-full max-w-[460px] flex flex-col items-center justify-center">
            <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest text-center">
              {tabIndex === 1 ? "Select Annual Volume" : "Select Monthly Volume"}
            </p>
            <Slider
              defaultValue={0}
              min={0}
              max={5}
              step={null}
              marks={tabIndex === 1 ? sharedAnnualMarks : sharedMonthlyMarks}
              value={globalSliderIndex}
              onChange={handleGlobalSliderChange}
              sx={{
                color: "#011E53",
                height: 4,
                padding: "16px 0",
                width: "100%",
                "& .MuiSlider-markLabel": {
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  marginTop: "8px",
                  color: "#64748b"
                },
                "& .MuiSlider-thumb": {
                  width: 20,
                  height: 20,
                  backgroundColor: "#fff",
                  border: "2px solid #011E53",
                  transition: "box-shadow 0.2s ease, transform 0.1s ease",
                  "&:hover, &.Mui-focusVisible": {
                    boxShadow: "0 0 0 8px rgba(1, 30, 83, 0.1)",
                    transform: "translate(-50%, -50%) scale(1.1)",
                  },
                  "&::before": { display: "none" },
                  boxShadow: "0 2px 4px -1px rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.05)",
                },
                "& .MuiSlider-track": {
                  border: "none",
                  backgroundColor: "#011E53"
                },
                "& .MuiSlider-rail": {
                  backgroundColor: "#e2e8f0",
                  opacity: 1
                }
              }}
            />
          </div>
        </div>

        <div className="pricing-table-area-four relative z-10 w-full mt-2 lg:mt-6 transition-all duration-300">
          <TabPanel>
            <PricingMonthly
              globalSliderIndex={globalSliderIndex}
              onSliderChange={(e) =>
                setSliderValue({
                  ...sliderValue,
                  ...e,
                })
              }
            />
          </TabPanel>
          {/* End Pricing Month */}
          <TabPanel>
            <PricingYearly
              globalSliderIndex={globalSliderIndex}
              onSliderChange={(e) =>
                setSliderValue({
                  ...sliderValue,
                  ...e,
                })
              }
            />
          </TabPanel>
          {/* End Pricing Year */}
        </div>
      </Tabs>

      <div className="my-16 text-center">
      <Link href="#pricing-table">
        <Button variant="outline" size="lg" className="font-semibold">
          {t("showPlanCompare")}
        </Button>
      </Link>
      </div>
      <div className={styles.testimonials}>
        <div
          className={styles.width}
          style={{
            display: "flex",
            flexDirection: "column",
            height: "250px",
            minHeight: "250px",
            margin: "8px",
            borderRadius: "16px",
            backgroundColor: "#005AC5",
            flex: "1",
          }}
        >
          <h3
            className={playfairDisplay.className}
            style={{
              color: "#FFF",
              fontSize: "30px",
              fontWeight: "600",
              width: "80%",

              padding: "32px",
            }}
          >
            {t("trustedBy1")} {constants.organisations} {t("trustedBy2")}
          </h3>

          <BrandTwo isDark={true} />
        </div>
        <Tile
          color="#5D2F2F"
          position={{
            left: "20%",
          }}
          personName="George Morris"
          designation="Founder"
          logo="/images/landing/platform.svg"
          profileImg="/images/landing/george.png"
          dataAos="fade-left"
          imgStyle={{
            height: "90%",
          }}
          style={{
            alignItems: "flex-end",
            height: "250px",
            flex: "1",
          }}
        >
          Certopus has{" "}
          <strong>saved our training company time and money</strong> by
          streamlining the administration and issuing of student certificates.
          <strong>
            {" "}
            The interface is very user friendly and the service support is
            excellent.
          </strong>
        </Tile>
      </div>

      <SocialProof />
      <div
        style={{
          height: headerHeight,
        }}
      >
        <div
          id="pricing-table"
          ref={stickyHeader}
          className={styles.stickyHeader}
          style={{
            display: "grid",
            gridTemplateColumns: "300px repeat(3, 220px)",
            justifyContent: "center",
            alignItems: "center",
            maxWidth: "1440px",
            margin: "auto",

            padding: "0 16px",
            paddingBottom: "30px",
            borderBottom: "1px solid #E5E5E5",
          }}
        >
          <div
            className={styles.hideT}
            style={{
              display: "flex",
              flexDirection: "column",
              height: "160px",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                textAlign: "center",
                color: "#2C353D",
                fontSize: "16px",
                fontWeight: "600",
                marginBottom: "8px",
                paddingBottom: "8px",
              }}
            >
              Billing Frequency
            </p>
            <Tabs
              key={"bottom"}
              selectedIndex={tabIndex}
              onSelect={(index) => setTabIndex(index)}
            >
              <TabList
                className="m-0 nav nav-tabs justify-content-center pricing-nav-three"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "75%",
                  margin: "0 auto ",
                  height: "50px",
                  backgroundColor: "#F8F9FA",
                  borderRadius: "12px",
                  // padding: "4px",
                  border: "1px solid #D1D5DB",
                  position: "relative",
                }}
              >
                <Tab
                  style={{
                    flex: 1,
                    padding: "12px",
                    textAlign: "center",
                    borderRadius: "12px",
                    backgroundColor: tabIndex === 0 ? "var(--primary)" : "transparent",
                    color: tabIndex === 0 ? "white" : "#2C353D",
                    fontWeight: "600",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "50px",
                    border: "none",
                    position: "relative",
                  }}
                >
                  {t("monthly")}
                </Tab>

                <Tab
                  style={{
                    flex: 1,
                    padding: "12px",
                    textAlign: "center",
                    borderRadius: "12px",
                    backgroundColor: tabIndex === 1 ? "var(--primary)" : "transparent",
                    color: tabIndex === 1 ? "white" : "#2C353D",
                    fontWeight: "600",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "50px",
                    border: "none",
                  }}
                >
                  {t("Annual")}
                  <div
                    style={{
                      fontSize: "8px",
                      lineHeight: "12px",
                      color: "#2C353D",
                      padding: "2px 6px",
                      backgroundColor: "#FED966",
                      borderRadius: "8px",
                      fontWeight: "bold",
                      whiteSpace: "nowrap",
                      // marginTop: "2px",
                      marginBottom: "2px",
                    }}
                  >
                    {t("twoMonthsFree")}
                  </div>
                </Tab>
              </TabList>
              <TabPanel />
              <TabPanel />
            </Tabs>
          </div>
          {[
            {
              name: "Free",
              price: "$0 forever",
              color: "#6C6C6C",
            },

            {
              name: "Standard",
              price:
                tabIndex == 0
                  ? `$${sliderValue[0].text}/mo billed monthly`
                  : `$${(parseFloat(sliderValue[0].text) * (10 / 12)).toFixed(
                      2
                    )}/mo billed annually`,
              color: "#FC9D00",
            },
            {
              name: "Professional",
              price:
                tabIndex == 0
                  ? `$${sliderValue[1].text}/mo billed monthly`
                  : `$${(parseFloat(sliderValue[1].text) * (10 / 12)).toFixed(
                      2
                    )}/mo billed annually`,
              color: "#E94862",
            },
          ].map((item) => {
            return (
              <div
                className={styles.hideT}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "space-evenly",
                  border: "0.75px solid rgba(121, 136, 136, 0.50)",
                  borderRadius: "16px",
                  padding: "16px",
                  margin: "0 8px",
                }}
              >
                <h3
                  style={{
                    color: item.color,
                    fontSize: "24px",
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    color: "rgba(108, 108, 108, 0.50)",
                    fontSize: "14px",
                    lineHeight: "14px",
                    marginBottom: "16px",
                  }}
                >
                  {item.price}
                </p>
                <a
                  href="https://app.certopus.com/"
                  style={{
                    border:
                      item.name === "Professional"
                        ? "0.75px solid " + item.color
                        : "0.75px solid rgba(121, 136, 136, 0.50)",
                    borderRadius: "6px",
                    padding: "0 8px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "14px",
                    color: item.name === "Professional" ? "white" : "#2C353D",
                    backgroundColor:
                      item.name === "Professional" ? item.color : "none",
                  }}
                >
                  {item.name === "Free" ? "Start Free" : "Sign Up"}
                </a>
              </div>
            );
          })}
          <div
            className={styles.showT}
            style={{
              display: "flex",
              flexDirection: "row",
            }}
            data-aos="fade-up"
            data-aos-duration="1200"
            data-aos-delay="150"
          >
            {["Free", "Standard", "Professional"].map((item, index) => {
              return (
                <p
                  style={{
                    color:
                      index === selectedIndex
                        ? "#2C353D"
                        : "rgba(108, 108, 108, 0.50)",
                    padding: "0 8px",
                  }}
                  onClick={() => setSelectedIndex(index)}
                >
                  {item}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      <div ref={tableRef}>
        <PricingTable
          content={
            tabIndex === 0 ? generalContentMonthly : generalContentAnnual
          }
          tooltips={generalContentTooltip}
          category="General"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={designContent}
          tooltips={designContentTooltip}
          category="Design"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={issuanceContent}
          tooltips={issuanceContentTooltip}
          category="Issuance"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={emailingContent}
          tooltips={emailingContentTooltip}
          category="Emailing"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={brandingContent}
          tooltips={brandingContentTooltip}
          category="Branding"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={socialContent}
          tooltips={socialContentTooltip}
          category="Social Media"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={credentialManagementContent}
          tooltips={credentialManagementContentTooltip}
          category="Digital Credentials Management"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={securityContent}
          tooltips={securityContentTooltip}
          category="Verification & Security"
          selectedIndex={selectedIndex}
        />
        <PricingTable
          content={supportContent}
          tooltips={supportContentTooltip}
          category="Support & Services"
          selectedIndex={selectedIndex}
        />
      </div>
      <div className="text-center mt-50">
        <h5>
          {t("talkToUsPre") + " "}
          <Link
            className="text-blue-500 hover:text-blue-700"
            href="https://bit.ly/3zeDfAr"
          >
            {t("talkToUs")} → 
          </Link>
          
        </h5>
      </div>
      <div className={styles.landingCards} key="supportCard" data-aos="fade-up">
        <LandingSolidCard
          title={t("ngoTitle")}
          image="https://ik.imagekit.io/yfetaruyc/supporthands_nJ0VXpuGiA.png"
          backgroundColor="#005AC5"
          button={t("talkToSales")}
          imgClass={styles.hideM}
          imgStyle={{
            position: "absolute",
            right: "0",
            bottom: "0",
            height: "100%",
            width: "auto",
            zIndex: "10",
          }}
        >
          <p className={styles.supportText}>{t("ngoDescription")}</p>
        </LandingSolidCard>
      </div>
      <Faq />
      <footer
        className="mt-20 theme-footer-seven md:mt-16"
        data-aos="fade-up"
        data-aos-offset="200"
      >
        <div className="max-w-[1600px] mx-auto px-4">
          <div className="max-w-[1300px] mx-auto">
            <FooterSeven />
          </div>

          <div className="max-w-[1300px] mx-auto">
            <div className="bottom-footer">
              <CopyRightFive />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Pricing;

function PricingTable(props: {
  content: (string | number | boolean)[][];
  category: string;
  tooltips: string[];
  selectedIndex?: number;
}) {
  const { content, category, tooltips, selectedIndex } = props;
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    function update() {
      // check if mobile
      let mobile = typeof window !== "undefined" && window.innerWidth <= 1023;
      setIsMobile(mobile);
    }
    window.addEventListener("resize", update);
    update();
  }, []);
  const cellStyle = {
    borderBottom: "1px solid #E5E5E5",
    padding: "20px 0",
    color: "#2C353D",
    fontSize: "18px",
    display: "flex",
  };
  return (
    <div
      key={category}
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "300px repeat(3, 220px)",
        justifyContent: "center",
        maxWidth: "1440px",
        margin: "auto",
        marginTop: "20px",
        padding: "0 32px",
      }}
    >
      <div
        style={{
          fontWeight: "bold",
          color: "#2C353D",
          fontSize: "20px",
          marginTop: "16px",
        }}
      >
        {category}
      </div>
      <div></div>
      <div className={styles.hideT}></div>
      <div className={styles.hideT}></div>

      {content.map((row, rowIndex) => {
        let rowData = row;
        if (isMobile) {
          rowData = [row[0], row[(selectedIndex ?? 2) + 1]];
        }
        return rowData.map((col, index) => {
          // Check if the value is a boolean
          if (typeof col === "boolean") {
            // Render a cross or tick mark based on the value
            return col ? (
              <div
                key={`${rowIndex}-${index}`}
                style={{
                  ...cellStyle,
                  justifyContent: index === 0 ? "left" : "center",
                  backgroundColor: index === 3 ? "rgb(233 72 98 / 5%)" : "none",
                }}
              >
                <img
                  src="/images/icon/76.svg"
                  alt="check-icon"
                  height={20}
                  style={{
                    maxWidth: "24px",
                  }}
                />
              </div>
            ) : (
              <div
                key={`${rowIndex}-${index}`}
                style={{
                  ...cellStyle,
                  justifyContent: index === 0 ? "left" : "center",
                  backgroundColor: index === 3 ? "rgb(233 72 98 / 5%)" : "none",
                }}
              >
                ✖️
              </div>
            );
          } else {
            // Render the value as is
            return (
              <div
                key={`${rowIndex}-${index}`}
                style={{
                  ...cellStyle,
                  justifyContent: index === 0 ? "left" : "center",
                  alignItems: "center",
                  backgroundColor: index === 3 ? "rgb(233 72 98 / 5%)" : "none",
                }}
              >
                {col}
                {index === 0 && (
                  <OverlayTrigger
                    placement="bottom"
                    overlay={
                      <Tooltip 
                        id={`tooltip-${rowIndex}`} 
                        className="bg-slate-800 text-white text-xs font-medium px-3 py-2 rounded shadow-xl max-w-[250px] tracking-wide border border-slate-700" 
                        style={{ zIndex: 9999, whiteSpace: "normal" }}
                      >
                        {tooltips[rowIndex]}
                      </Tooltip>
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="ml-3 cursor-help text-slate-400 hover:text-primary transition-colors"
                    >
                      <path
                        d="M6.3 10.5H7.7V6.3H6.3V10.5ZM7 4.9C7.19833 4.9 7.3647 4.8328 7.4991 4.6984C7.6335 4.564 7.70047 4.39787 7.7 4.2C7.7 4.00167 7.6328 3.8353 7.4984 3.7009C7.364 3.5665 7.19787 3.49953 7 3.5C6.80167 3.5 6.6353 3.5672 6.5009 3.7016C6.3665 3.836 6.29953 4.00213 6.3 4.2C6.3 4.39833 6.3672 4.5647 6.5016 4.6991C6.636 4.8335 6.80213 4.90047 7 4.9ZM7 14C6.03167 14 5.12167 13.8161 4.27 13.4484C3.41833 13.0807 2.6775 12.582 2.0475 11.9525C1.4175 11.3225 0.918867 10.5817 0.5516 9.73C0.184333 8.87833 0.000466667 7.96833 0 7C0 6.03167 0.183867 5.12167 0.5516 4.27C0.919333 3.41833 1.41797 2.6775 2.0475 2.0475C2.6775 1.4175 3.41833 0.918867 4.27 0.5516C5.12167 0.184333 6.03167 0.000466667 7 0C7.96833 0 8.87833 0.183867 9.73 0.5516C10.5817 0.919333 11.3225 1.41797 11.9525 2.0475C12.5825 2.6775 13.0814 3.41833 13.4491 4.27C13.8168 5.12167 14.0005 6.03167 14 7C14 7.96833 13.8161 8.87833 13.4484 9.73C13.0807 10.5817 12.582 11.3225 11.9525 11.9525C11.3225 12.5825 10.5817 13.0814 9.73 13.4491C8.87833 13.8168 7.96833 14.0005 7 14ZM7 12.6C8.56333 12.6 9.8875 12.0575 10.9725 10.9725C12.0575 9.8875 12.6 8.56333 12.6 7C12.6 5.43667 12.0575 4.1125 10.9725 3.0275C9.8875 1.9425 8.56333 1.4 7 1.4C5.43667 1.4 4.1125 1.9425 3.0275 3.0275C1.9425 4.1125 1.4 5.43667 1.4 7C1.4 8.56333 1.9425 9.8875 3.0275 10.9725C4.1125 12.0575 5.43667 12.6 7 12.6Z"
                        fill="currentColor"
                      />
                    </svg>
                  </OverlayTrigger>
                )}
              </div>
            );
          }
        });
      })}
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  // Explicitly typed locale
  return {
    props: {
      ...(await serverSideTranslations(locale, ["pricing", "home"])),
      // Will be passed to the page component as props
    },
  };
}
