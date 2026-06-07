import Head from "next/head";
import Link from "next/link";
import styles from "../../styles/C.module.sass";
import verify from "../../styles/Verify.module.sass";
import turbo from "../../styles/turbohero-background.module.css";
import React, { useEffect, useState } from "react";
import Footer from "../../components/footer/FooterFive";
import Script from "next/script";
import NotFound from "../404";
import { useTranslation, Trans } from "next-i18next";
import HeaderVerify from "../../components/header/verify/HeaderVerify";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import VerifyFooter from "../../components/footer/VerifyFooter";
import Popup from "reactjs-popup";
import Microlink from "@microlink/react";
import Confetti from "react-confetti";
import { GetServerSidePropsContext } from "next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomGTag } from "../../components/CustomGTag";
import { cn } from "@/lib/utils";
import { VerificationDialog } from "@/components/verification-dialog";

declare global {
  interface Window {
    intercomSettings?: any;
    Intercom?: any;
    gtag?: any;
    customDataLayer: any;
  }
}

// Define types for props
interface CertificatePageProps {
  data: any; // Replace 'any' with a more specific type if available
  id: string;
  walletLink: string;
  isCustom: boolean;
}
interface SpotProfile {
  id: string;
  email: string;
  username: string;
  fullName?: string;
  profilePicture?: string;
}
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const bucketUrl = process.env.NEXT_PUBLIC_BUCKET;

//Added a check to throw an error if NEXT_PUBLIC_BUCKET is not defined, ensuring that bucketUrl is always valid before use.
if (!bucketUrl) {
  throw new Error("NEXT_PUBLIC_BUCKET environment variable is not defined.");
}

const isProd = bucketUrl.includes("certopus.");

const imagekitUrl = isProd
  ? "https://ik.imagekit.io/certopus/"
  : "https://ik.imagekit.io/yfetaruyc/uploads/";

function CertificatePage({
  data,
  id,
  walletLink,
  isCustom,
}: CertificatePageProps) {
  const [isLoading, setLoading] = useState<boolean>(true);
  const [image, setImage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [href, setHref] = useState<string>("https://certopus.com/c/" + id);
  const [share, setShare] = useState<boolean>(false);
  const { t } = useTranslation(["common"]);
  const baseColor = "#" + (data?.color?.substring(2) || "ff6e30");
  const skills: string[] = data?.skills || [];
  let primary: boolean = true;
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [spotProfile, setSpotProfile] = useState<SpotProfile | null>(null);
  const [abTestVariant, setAbTestVariant] = useState<"tile" | "banner">("tile");
  const [googleWalletLoading, setGoogleWalletLoading] =
    useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("Email");
  const [showVerificationDialog, setShowVerificationDialog] = useState<boolean>(false);

  // Define cdnUrl based on existing bucket URL
  const cdnUrl = bucketUrl;

  if (data?.primary === 0) {
    primary = true;
  } else {
    primary = false;
  }
  const [isCertificate, setIsCertificate] = useState<boolean>(primary);

  const onDemandPdf = baseUrl + "obi/generate_cert/" + id + "?pdf=true";
  const onDemandImage = baseUrl + "obi/generate_cert/" + id;

  useEffect(() => {
    // A/B test logic - 50/50 split
    const variant = Math.random() < 0.5 ? "tile" : "banner";
    setAbTestVariant(variant);
    // Set the width and height
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);

    //fetch spot profile
    if (!spotProfile) {
      fetch(baseUrl + "spot/" + id)
        .then((res) => res.json())
        .then((data) => {
          setSpotProfile(data.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }

    // Set the CSS variable on :root
    document.documentElement.style.setProperty("--red-light", baseColor);

    if (isCustom === false) {
      const APP_ID = "x0hh0q37";
      window.intercomSettings = {
        app_id: APP_ID,
      };

      (function () {
        const w = window;
        const ic = w.Intercom;

        if (typeof ic === "function") {
          ic("reattach_activator");
          ic("update", w.intercomSettings);
        } else {
          const d = document;
          const i = function (...args: any[]) {
            i.c(arguments);
          };
          i.c = function (args: IArguments) {
            i.q.push(args);
          };
          i.q = [] as any;
          w.Intercom = i;

          const l = function () {
            const s = d.createElement("script");
            s.type = "text/javascript";
            s.async = true;
            s.src = "https://widget.intercom.io/widget/" + APP_ID;
            const x = d.getElementsByTagName("script")[0];
            if (x && x.parentNode) {
              x.parentNode.insertBefore(s, x);
            }
          };

          if (document.readyState === "complete") {
            l();
          } else {
            w.addEventListener("load", l, false);
          }
        }
      })();
    }
    if (window?.location?.href) {
      setHref(window.location.href);
    }
    if (data?.to && id) {
      if (data?.type === "badge") {
        setCurrentImage(baseUrl + "obi/generate_baked_badge/" + id);
      } else {
        const certificateImage = onDemandImage;
        setImage(certificateImage);
        setCurrentImage(
          data?.primary === 0
            ? certificateImage
            : baseUrl + "obi/generate_baked_badge/" + id
        );
      }
    }
    setLoading(false);
  }, [data, id, isCustom]);

  if (!data?.to)
    return (
      <NotFound
        message={
          <h2 className="font-slab">
            Sorry, <br />
            The Certificate Can't <br />
            be Found.
          </h2>
        }
        //Added a subtitle prop to the NotFound component to satisfy the required prop types.
        subtitle={
          <p>
            The certificate you are looking for does not exist or has been
            removed.
          </p>
        }
      />
    );
  if (data?.blocked)
    return (
      <NotFound
        message={
          <h2 className="font-slab">
            {data?.blocked?.title ||
              "Sorry, <br /> The Certificate Can't <br /> be Found."}
          </h2>
        }
        subtitle={
          <p>
            {data?.blocked?.subtitle ||
              "The certificate you are looking for has been blocked by the issuer."}
          </p>
        }
      />
    );

  // const blured = () =>{
  //   setBlurEffect(true)
  // }
  const overlayStyle: React.CSSProperties = {
    background: "rgba(0,0,0,0.5)",
    backdropFilter: "blur(2px)",
    boxShadow: "0px 4px 24px 2px rgba(0, 0, 0, 0.12)",
  };

  const handleGoogleWallet = async () => {
    setGoogleWalletLoading(true);
    try {
      const response = await fetch(
        `${baseUrl}certificates/${id}/google-wallet`
      );
      const data = await response.json();

      if (data.message === "success" && data.addToWalletUrl) {
        window.open(data.addToWalletUrl, "_blank");
      }
    } catch (error) {
      console.error("Error adding to Google Wallet:", error);
    } finally {
      setGoogleWalletLoading(false);
    }
  };

  return (
    <>
      {data.celebrate && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          drawShape={(ctx) => {
            const numPoints = 5;
            const outerRadius = 10;
            const innerRadius = outerRadius / 2;
            ctx.beginPath();
            ctx.moveTo(0, 0 - outerRadius);

            for (let n = 1; n < numPoints * 2; n++) {
              const radius = n % 2 === 0 ? outerRadius : innerRadius;
              const x = radius * Math.sin((n * Math.PI) / numPoints);
              const y = -1 * radius * Math.cos((n * Math.PI) / numPoints);
              ctx.lineTo(x, y);
            }
            ctx.fill();
            ctx.closePath();
          }}
          style={{
            zIndex: "100000",
            position: "absolute",
          }}
        />
      )}
      <div
        className="pt-16 overflow-hidden"
        style={{ "--red-light": baseColor } as React.CSSProperties}
      >
        <Head>
          <title>
            {data.to + (isCustom ? ` | ${data.by}` : " | Certopus")}
          </title>
          <meta name="author" content={data.by} />
          <meta property="og:type" content="website" />
          <meta
            name="description"
            content={`${data.to} has received a verifiable certificate from ${
              data.by
            }${isCustom ? "" : ", powered by Certopus"}`}
          />
          <meta property="og:site_name" content={data.by} />

          <meta
            property="og:description"
            content={`${data.to} has received a verifiable certificate from ${
              data.by
            }${isCustom ? "" : ", powered by Certopus"}`}
          />
          <meta
            property="og:image"
            content={
              data.walletId === "" || data.walletId === undefined
                ? "https://ik.imagekit.io/certotest/preview-none_GNTWtcvEo.png"
                : data.primary === 1
                ? imagekitUrl +
                  "tr:h-352,w-627,cm-pad_resize/badges/" +
                  id +
                  ".png"
                : onDemandImage
            }
          />
          {/* <meta property="og:url" content="<<Certificate Url>>" /> */}

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@certopus" />
          <meta name="twitter:creator" content="@certopus" />
          <meta
            name="twitter:title"
            content={data.to + (isCustom ? ` | ${data.by}` : " | Certopus")}
          />
          <meta
            name="twitter:description"
            content={`${data.to} has received a verifiable certificate from ${
              data.by
            }${isCustom ? "" : ", powered by Certopus"}`}
          />
          <meta
            name="twitter:image"
            content={
              data.walletId === "" || data.walletId === undefined
                ? "https://ik.imagekit.io/certotest/preview-none_GNTWtcvEo.png"
                : data.primary === 1
                ? imagekitUrl +
                  "tr:h-315,w-600,cm-pad_resize/badges/" +
                  id +
                  ".png"
                : onDemandImage
            }
          />
          <meta name="twitter:image:alt" content={data.by + " logo"} />

          <meta name="googlebot" content="all" />
          <meta name="bingbot" content="all" />
          <meta name="robots" content="all" />
          {data.favicon && <link rel="icon" href={data.favicon} />}
        </Head>
        <CustomGTag isCustom={isCustom} org={data} />
        <Script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"></Script>
        {isCustom && data?.js && (
          <div dangerouslySetInnerHTML={{ __html: `${data?.js}` }} />
        )}
        <HeaderVerify
          logo={
            isCustom
              ? data.eventImage || data.logo
              : data.eventImage ||
                data.organisationImage ||
                "/images/logo/certopus_logo.svg"
          }
          isCustom={isCustom}
          isVerify={true}
          ctaLink={"#"}
          ctaText={t("verify")}
          onCtaClick={() => setShowVerificationDialog(true)}
          website={data?.website || ""}
        />

        {/* <div
        className={styles.bg + " row" + " " + styles.mobilerow}
        style={{
          backgroundColor: baseColor + "10",
        }}
      >
        <div
          className={styles.bg2}
          style={{
            backgroundColor: baseColor + "10",
          }}
        >
          <img src={image} className={styles.certimg} />
        </div>

        <div style={{ marginLeft: "auto", marginRight: "auto" }}>
          <img
            src={image}
            className={styles.certi}
            style={{ borderRadius: "20px" }}
          />
        </div>
      </div> */}

        {/* ---------------------------------------- */}
        {data?.expired && (
          <div
            style={{
              // @ts-ignore
              "--color": "#f02727",
              width: "100vw",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 100,
              backgroundColor: "#f0272710",
              color: "#f02727",
            }}
          >
            <div style={{ marginLeft: "08px" }} className={styles.ctaBtn__text}>
              This credential is expired
            </div>
          </div>
        )}
        {data?.isPathwaysEnabled && (
          <a href={"/pathways/" + id} target="_blank" rel="noreferrer">
            <div
              style={{
                // @ts-ignore
                "--color": baseColor,
                width: "100vw",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 100,
                backgroundColor: baseColor + "10",
                color: baseColor,
              }}
              className="font-sourceSansPro"
            >
              <div
                style={{ marginLeft: "08px" }}
                className={styles.ctaBtn__text}
              >
                This credential is part of a pathway{" "}
                <span style={{ textDecoration: "underline" }}>
                  View full pathway
                </span>
              </div>
            </div>
          </a>
        )}
        <div className={styles.all}>
          <GradBg className="hidden md:block" />

          <div className={styles.detailsShowcase}>
            <div
              className="flex flex-col flex-wrap"
              style={{
                flex: "2",
              }}
            >
              <CertImage />
            </div>
            <div className={styles.horDivider}></div>
            <div className={`${styles.rightCards} ${styles.showT} mb-5`}>
              <CredSwitcher />
            </div>
            <MainCtaBtns
              className={`${styles.showM} flex justify-center m-3`}
            />
            <div className={styles.rightCards}>
              <div className={styles.row}>
                <CertInfoCard />
                {data.disableShare !== true && (
                  <div className={styles.horDivider} />
                )}
                {data.disableShare !== true && <ShareCard />}
              </div>
              <div className={styles.vertDivider}></div>
              <div className={styles.row}>
                <CertAdditionInfoCard />

                {skills.length > 0 ? (
                  <>
                    <div className={styles.horDivider}></div>
                    <SkillsCard />
                  </>
                ) : null}
              </div>
            </div>
          </div>
          <div className={styles.vertDivider}></div>
          <div className={styles.detailsShowcase}>
            <div
              className={`${styles.rightCards} ${styles.hideT}`}
              style={{
                flex: "2",
              }}
            >
              <CredSwitcher />
            </div>
            <div className={`${styles.horDivider}`}></div>
            <div
              className={`${styles.rightCards} ${styles.hideM}`}
              style={{
                flex: "3",
              }}
            >
              <MainCtaBtns className={`${styles.hideM} flex-3 font-sourceSansPro`} />
            </div>
          </div>
        </div>

        <DescriptionCard />

        <footer className={verify.footer} style={{ position: "relative" }}>
          <Footer orglogo={isCustom ? data.logo : null} />

          <div className="lg-container">
            <div className="overflow-hidden footer">
              <VerifyFooter data={data} t={t} />
            </div>
          </div>
        </footer>
      <VerificationDialog
        isOpen={showVerificationDialog}
        onClose={() => setShowVerificationDialog(false)}
        data={data}
        baseColor={baseColor}
      />
      </div>
    </>
  );

  function CredSwitcher() {
    if (data.type === "both") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              cursor: "pointer",
              backgroundColor: baseColor + "10",
              borderRadius: "4px",
              height: "100px",
              marginTop: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onClick={() => {
              setIsCertificate(true);
            }}
          >
            {image && (
              <img
                src={image}
                alt="certi"
                onClick={() => setCurrentImage(image)}
                style={{
                  borderRadius: "4px",
                  objectFit: "contain",
                  maxHeight: "100px",
                  padding: "0px 6px",
                  height: "80px",
                  width: "110px",
                }}
              />
            )}
          </div>
          <div
            style={{ cursor: "pointer" }}
            onClick={() => {
              setIsCertificate(false);
            }}
          >
            <img
              src={baseUrl + "obi/generate_baked_badge/" + id}
              alt="badge"
              onClick={() =>
                setCurrentImage(baseUrl + "obi/generate_baked_badge/" + id)
              }
              style={{
                borderRadius: "4px",
                objectFit: "contain",
                maxHeight: "100px",
                marginTop: "20px",
                marginLeft: "20px",
                backgroundColor: baseColor + "10",
              }}
            ></img>
          </div>
        </div>
      );
    }

    return <></>;
  }

  function SkillsCard() {
    return (
      <div
        className={`${styles.showCase}`}
        style={
          {
            "--border-color": baseColor,
          } as React.CSSProperties
        }
      >
        <h6 style={{ color: "#80868B" }} className="font-sourceSansPro">{t("Skills")}</h6>
        <div className="row" style={{ margin: "0" }}>
          {skills.map((skill) => {
            return (
              <a
                key={skill} // Added key for list items
                href={"https://www.linkedin.com/jobs/search/?keywords=" + skill}
              >
                <p
                  className={`${styles.roundedBorder} font-sourceSansPro`}
                  style={{
                    color: baseColor,
                    backgroundColor: baseColor + "10",
                  }}
                >
                  {skill}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  function DescriptionCard() {
    return (
      <div className={`${styles.description} font-sourceSansPro`}>
        <div className={styles.description__card}>
          <div>
            <h5 className="font-semibold text-2xl/10 font-sourceSansPro">
              {t("CredentialDescription")}
            </h5>
            <div className={styles.desctext}>{data.description}</div>
          </div>
          <div
            className={styles.vertDivider}
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: baseColor + "10",
              margin: "20px 0px",
            }}
          />
          <div
            className={styles.showM}
            style={{
              margin: "10px 0px",
            }}
          />
          <div>
            <h5 className="font-semibold text-2xl/10 font-sourceSansPro">
              {t("EarningCriteria")}
            </h5>
            <div className={styles.desctext}>{data?.criteria || ""}</div>
          </div>
          {data?.evidenceStatus === "approved" && (
            <>
              <div
                className={styles.vertDivider}
                style={{
                  width: "100%",
                  height: "2px",
                  backgroundColor: baseColor + "10",
                  margin: "20px 0px",
                }}
              />
              <div
                className={styles.showM}
                style={{
                  margin: "10px 0px",
                }}
              />
              <div>
                <h5 className={styles.description__title}>{t("Evidence")}</h5>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginBottom: "10px",
                    alignItems: "center",
                  }}
                >
                  <img
                    className="ml-2 d-inline"
                    src="/images/icon/verification-badge.svg"
                    alt="verified tag"
                    width={20}
                    height={20}
                    title="Evidence Verified"
                  />
                  <div className={styles.background}>
                    <div style={{ marginLeft: "10px", fontSize: "14px" }}>
                      {data?.evidence || "N/A"}
                    </div>
                  </div>
                </div>

                <Microlink url={data?.evidence || ""} />
                {/* <Microlink
                  url={
                    "https://drive.google.com/file/d/1qfeQfU-eRv41QHrZZsGYtVJrqOrSO13q/view?usp=drive_link"
                  } 
                 /> */}
              </div>
            </>
          )}
        </div>
        <div className={styles.horDivider + " " + styles.hideM}></div>

        <div className="flex flex-col space-y-4">
          {data.showSpotProfile && (
            <div
              className={cn(
                "flex flex-col mx-auto p-5 max-w-[450px] w-full bg-white rounded-xl shadow-lg"
              )}
            >
              <div className="flex items-center justify-between gap-4">
                {/* Logo */}
                <img
                  src={
                    spotProfile?.profilePicture ||
                    "https://spoteleven.com/logos/web-app-manifest-192x192.png"
                  }
                  alt="SpotEleven Logo"
                  className="object-contain w-10 h-10"
                />

                {/* Title and Subtitle */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 font-sourceSansPro">
                    {spotProfile?.fullName || "Claim Your Spot"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {spotProfile?.username
                      ? `@${spotProfile?.username}`
                      : "A platform to showcase your skills"}
                  </p>
                </div>

                {/* CTA Button */}
                <Link
                  href={
                    spotProfile
                      ? `https://spoteleven.com/${spotProfile?.username}`
                      : `https://spoteleven.com/unclaimed?ref=CERTOPUS&wallet=${walletLink
                          .split("/")
                          .pop()}`
                  }
                >
                  <button
                    className={cn(
                      styles.hideM,
                      "px-4 py-2 bg-black text-white text-sm font-medium rounded-full"
                    )}
                  >
                    {spotProfile ? "View Protfolio" : "Claim Portfolio"}
                  </button>
                  <button
                    className={cn(
                      styles.showM,
                      "px-4 py-2 bg-black text-white text-sm font-medium rounded-full"
                    )}
                  >
                    View
                  </button>
                </Link>
              </div>
            </div>
          )}

          {/* Organisation Card */}
          {/* <div
            className={cn(
              styles.hideM,
              "flex flex-col mx-auto flex-1 p-5 max-w-[450px] bg-white rounded-xl shadow-lg w-full"
            )}
          >
            <div
              style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
              }}
            >
              <img
                src={
                  data.eventImage ||
                  data.organisationImage ||
                  "/images/logo/certopus_logo.svg"
                }
                alt="Organisation Logo"
                style={{ width: "70px", height: "70px", objectFit: "contain" }}
              />
              <h4 style={{ lineHeight: "1.5" }}>
                {data.by}
                {data.status === "verified" && (
                  <img
                    className="inline ml-2"
                    src="/images/icon/verification-badge.svg"
                    alt="verified tag"
                    width={17}
                    height={17}
                    title="Verified"
                  />
                )}
              </h4>
              <div className={styles.vertDivider}></div>
              <p
                className={styles.desctext}
                style={{
                  flexGrow: "1",
                }}
              >
                {data.metaDescription}
              </p>
              <div className={styles.vertDivider} />
              <Link href={data.ctaLink || data.website || "#"}>
                <div
                  className={styles.ctaBtn}
                  style={{ "--color": baseColor } as React.CSSProperties}
                >
                  <div className={styles.ctaBtn__text}>
                    {data.ctaText || "Learn More"}
                  </div>
                </div>
              </Link>
            </div>
          </div> */}

          {data.showOrderCertificate && abTestVariant === "banner" && (
            <div className="flex flex-col">
              <div
                className={cn(
                  "flex flex-col mx-auto p-5 max-w-[450px] bg-white rounded-xl shadow-lg w-full mb-6"
                )}
              >
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative">
                      <img
                        src={image || currentImage || ""}
                        alt="Certificate thumbnail"
                        className="object-contain w-24 h-auto rounded-md shadow-md"
                      />
                      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                        NEW
                      </div>
                    </div>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-center text-gray-900 font-sourceSansPro">
                    Turn Your Digital Achievement into a Physical Keepsake
                  </h3>

                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-gray-500 mr-1.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-xs text-gray-700">
                        Premium Displays
                      </span>
                    </div>
                    <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-gray-500 mr-1.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-xs text-gray-700">
                        Verified Design
                      </span>
                    </div>
                    <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-gray-500 mr-1.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-xs text-gray-700">
                        Quick Shipping
                      </span>
                    </div>
                  </div>

                  <a
                    href={`https://api.certifyd.co/credential/${id}?platform=certopus&variant=${
                      variant[
                        data?.assets.certificate_width +
                          "x" +
                          data?.assets.certificate_height
                      ]
                    }`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track(id + "-" + abTestVariant, "order")}
                    className="w-full"
                  >
                    <div
                      className="flex items-center justify-center w-full gap-2 px-4 py-2 font-medium text-white transition-all duration-200 ease-in-out transform shadow-md rounded-xl hover:shadow-lg hover:scale-105"
                      style={{ backgroundColor: baseColor }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        />
                      </svg>
                      Order Physical Copy
                    </div>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Wallet Buttons Row */}
          <div className="flex flex-row gap-2 justify-center max-w-[450px] mx-auto">
            {/* Google Wallet Button */}
            <button
              onClick={handleGoogleWallet}
              disabled={googleWalletLoading}
              className="flex items-center flex-1 gap-2 p-2 transition-all border border-gray-200 rounded-lg shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-md hover:bg-white/95 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center w-6 h-6 shrink-0">
                {googleWalletLoading ? (
                  <div className="w-4 h-4 border-b-2 border-gray-600 rounded-full animate-spin"></div>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                      fill="#4285f4"
                    />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 truncate">
                  {googleWalletLoading ? "Adding..." : "Google Wallet"}
                </p>
              </div>
            </button>

            {/* Apple Wallet Button */}
            <button
              disabled
              className="flex items-center flex-1 gap-2 p-2 border border-gray-200 rounded-lg shadow-sm opacity-50 cursor-not-allowed bg-white/80 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center w-6 h-6 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                    fill="#999"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-400 truncate">
                  Apple Wallet
                </p>
                <p className="text-xs text-gray-400 truncate">Coming Soon</p>
              </div>
            </button>

            {/* Europass Button */}
            <button
              disabled
              className="flex items-center flex-1 gap-2 p-2 border border-gray-200 rounded-lg shadow-sm opacity-50 cursor-not-allowed bg-white/80 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center w-6 h-6 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#003399"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M8 8h8M8 12h8M8 16h8"
                    stroke="#003399"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-400 truncate">
                  Europass
                </p>
                <p className="text-xs text-gray-400 truncate">Coming Soon</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  function ShareCard() {
    return (
      <div
        className={styles.showCase + " " + (share ? "" : styles.stickySocial)}
        style={{ "--border-color": baseColor } as React.CSSProperties}
      >
        {/* Showcase Your Achievement And Lottie-Player */}
        <div className={styles.showCase1 + " align-items-center"}>
          <div style={{ lineHeight: "1rem" }}>
            <h4
              className={`${styles.h4} font-sourceSansPro`}
              style={{ margin: "0", fontSize: "22px", lineHeight: "1.2" }}
            >
              {t("ShowcaseL1") + " "}
              <br />
              {t("ShowcaseL2")}
            </h4>
          </div>

          <div className={styles.hideM}>
            <lottie-player
              className={"container"}
              style={{
                width: "120px",
                height: "120px",
                top: "-16px",
                right: "0",
                position: "absolute",
              }}
              src="https://ik.imagekit.io/qlan/L5tHZqtWT2.json?updatedAt=1684243607334"
              background="transparent"
              speed="1"
              loop
              autoplay
            ></lottie-player>
          </div>
          {/* close button */}
          <div
            className={share ? "" : styles.showM}
            style={{
              position: "absolute",
              top: "0",
              right: "0",
              display: "none",
              padding: "10px",
              cursor: "pointer",
            }}
            onClick={() => {
              setShare(true);
            }}
          >
            <img
              src="https://img.icons8.com/ios-glyphs/30/000000/multiply.png"
              alt="close"
              width={16}
              height={16}
            />
          </div>
        </div>
        <div className={styles.vertDivider + " " + styles.showM}></div>

        {/* Social Media Account Handal */}
        <div
          className={styles.socials}
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${href}`}
            onClick={() => track(id, "linkedin")}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.socialBtn + " " + styles.linkedInBtn}>
              <img
                className={styles.center}
                src="/images/icon/linkedin-2.svg"
                alt="linkedin"
              />
            </div>
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${href}&t=Certificate`}
            onClick={() => track(id, "facebook")}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.socialBtn + " " + styles.facebookBtn}>
              <img
                className={styles.center}
                src="/images/icon/facebook-f.svg"
                alt="facebook"
              />
            </div>
          </a>

          <a
            href={`https://twitter.com/intent/tweet?url=${href}`}
            onClick={() => track(id, "twitter")}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.socialBtn + " " + styles.twitterBtn}>
              <img
                className={styles.center}
                src="/images/icon/twitter.svg"
                alt="twitter"
              />
            </div>
          </a>

          <a
            href={`https://wa.me/?text=View my credential wallet: \n${href}`}
            onClick={() => track(id, "whatsapp")}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.socialBtn + " " + styles.whatsappBtn}>
              <img
                className={styles.center}
                src="/images/icon/whatsapp--v1.svg"
                alt="whatsapp"
              />
            </div>
          </a>

          <a
            href={`mailto:?subject=Certificate | ${data.by}&body=View my verifiable credential issued by ${data.by} \n${href}`}
            className={styles.socialBtn + " " + styles.mailBtn}
            onClick={() => track(id, "mail")}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className={styles.center}
              src="/images/icon/new-post.png"
              alt="mail"
            />
          </a>
        </div>
      </div>
    );
  }

  function CertAdditionInfoCard() {
    return (
      <div
        className={styles.showCase}
        style={
          {
            flexGrow: "1",
            "--border-color": baseColor,
          } as React.CSSProperties
        }
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <div
            style={{
              flexGrow: "1",
            }}
          >
            <div className={`${styles.issueFont} font-sourceSansPro`}>{t("IssuedOn")}</div>
            <div className={`${styles.textOverflow} ${styles.issueFont2} font-sourceSansPro`}>
              {data.on}
            </div>
          </div>

          <div
            style={{
              flexGrow: "1",
            }}
          >
            <div className={`${styles.issueFont} font-sourceSansPro`}>{t("ExpiresOn")}</div>
            <div className={`${styles.textOverflow} ${styles.issueFont2} font-sourceSansPro`}>
              {data?.expires || t("Never")}
            </div>
          </div>
        </div>
        {/* create a divider */}
        <div className={styles.vertDivider + " " + styles.showM}></div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <img src="/images/icon/diploma.svg" />

          <div className={`${styles.background} font-sourceSansPro`} style={{ textAlign: "justify" }}>
            <div style={{ marginLeft: "10px", fontSize: "14px" }}>{id}</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <img
            src="https://ik.imagekit.io/certopus/extras/ipfs.svg"
            width={24}
            height={24}
          />

          <div className={`${styles.background} font-sourceSansPro`} style={{ textAlign: "justify" }}>
            <div style={{ marginLeft: "10px", fontSize: "14px" }}>
              {data?.ipfs || "N/A"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function MainCtaBtns({ className }: { className?: string }) {
    return (
      <div className={`${className || ""} flex flex-row flex-wrap gap-2`}>
        {/* LinkedIn Add Button - Fully clickable card */}
        <a
          href={`${baseUrl}certificates/${id}?addTo=linkedin`}
          target="_blank"
          rel="noreferrer"
          onClick={() => track(id, "linkedin")}
          className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-2.5 shadow-sm hover:shadow-md hover:bg-white/95 transition-all active:scale-95 w-[calc(50%-0.25rem)] md:w-auto"
        >
          <div className="relative shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 p-2"
              viewBox="0 0 50 50"
              fill={baseColor}
            >
              <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56c3.97,0,7.19,2.73,7.19,8.26V39z"></path>
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-900 truncate">
              Add to LinkedIn
            </p>
            <p className="text-xs text-gray-500 truncate">
              Professional profile
            </p>
          </div>

          <div className="text-gray-400 shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </a>

        {/* Download PDF Button - Fully clickable card */}
        <a
          href={
            isCertificate ? onDemandPdf : bucketUrl + "badges/" + id + ".png"
          }
          target="_blank"
          rel="noreferrer"
          onClick={() => track(id, "download")}
          className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-2.5 shadow-sm hover:shadow-md hover:bg-white/95 transition-all active:scale-95 w-[calc(50%-0.25rem)] md:w-auto"
        >
          <div className="relative shrink-0">
            <svg
              fill={baseColor}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 30 30"
              className="w-10 h-10 p-2"
            >
              <path d="M 7 3 C 5.895 3 5 3.895 5 5 L 5 26 C 5 27.105 5.895 28 7 28 L 23 28 C 24.105 28 25 27.105 25 26 L 25 10.5 C 25 10.235 24.895031 9.9809688 24.707031 9.7929688 L 18.207031 3.2929688 C 18.019031 3.1049688 17.765 3 17.5 3 L 7 3 z M 17 4.9042969 L 23.095703 11 L 18 11 C 17.448 11 17 10.552 17 10 L 17 4.9042969 z M 14.078125 12.300781 C 14.621125 12.300781 15.076375 12.530266 15.359375 12.947266 C 15.587375 13.281266 15.697266 13.710719 15.697266 14.261719 C 15.697266 15.206719 15.274234 16.690297 14.615234 18.279297 C 14.933234 19.000297 15.304219 19.714281 15.699219 20.363281 C 16.617219 20.369281 17.879203 20.452828 18.908203 20.798828 C 20.389203 21.294828 20.701172 22.110984 20.701172 22.708984 C 20.700172 23.569984 20.001797 24.5 18.466797 24.5 C 17.331797 24.5 16.066609 23.348484 14.974609 21.771484 C 14.178609 21.797484 13.422516 21.875187 12.728516 21.992188 C 11.456516 24.073187 10.015016 25.701172 8.9160156 25.701172 C 7.7080156 25.701172 7.3007812 24.507891 7.3007812 23.962891 C 7.3007812 22.249891 9.4673281 21.237187 11.861328 20.742188 C 12.313328 19.971187 12.750906 19.137547 13.128906 18.310547 C 12.571906 16.929547 12.228516 15.579172 12.228516 14.576172 C 12.228516 13.940172 12.359188 13.425016 12.617188 13.041016 C 12.939187 12.563016 13.459125 12.300781 14.078125 12.300781 z" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-900 truncate">
              Download certificate
            </p>
            <p className="text-xs text-gray-500 truncate">High-quality PDF</p>
          </div>

          <div className="text-gray-400 shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </a>

        {/* Embed Button - Consistent card-style layout */}
        <Popup
          trigger={
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-2.5 shadow-sm hover:shadow-md hover:bg-white/95 transition-all active:scale-95 w-[calc(50%-0.25rem)] md:w-auto cursor-pointer">
              <div className="relative shrink-0">
                <img
                  className="w-10 h-10 p-2"
                  src={`https://img.icons8.com/${baseColor.replace(
                    "#",
                    ""
                  )}/source-code`}
                  alt="embed"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 truncate">
                  Embed credential
                </p>
                <p className="text-xs text-gray-500 truncate">
                  For website/email
                </p>
              </div>

              <div className="text-gray-400 shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          }
          {...{ overlayStyle }}
          modal
          contentStyle={{
            maxWidth: "100%",
          }}
          position="top center"
        >
          <div className="w-full h-full p-4 bg-white rounded-lg">
            <h1 className="mb-1 text-2xl font-semibold text-gray-800 font-sourceSansPro">
              Embed your Digital Credential
            </h1>
            <p className="mb-1 text-lg font-medium text-gray-600 font-sourceSansPro">
              Easy to follow steps to embed your credentials
            </p>
            <Tabs defaultValue="Email" className="w-full">
              <TabsList>
                <TabsTrigger
                  value="Email"
                  onClick={() => setActiveTab("Email")}
                >
                  Gmail Signature
                </TabsTrigger>
                <TabsTrigger
                  value="Outlook"
                  onClick={() => setActiveTab("Outlook")}
                >
                  Outlook Signature
                </TabsTrigger>
                <TabsTrigger
                  value="Image"
                  onClick={() => setActiveTab("Image")}
                >
                  Image
                </TabsTrigger>
              </TabsList>
              <TabsContent value="Email">
                {/* Content for Gmail Signature */}
                <ul className="p-4 text-lg text-gray-800 font-sourceSansPro">
                  <li className="flex items-center">
                    1. Open Gmail and click on{" "}
                    <img
                      src="https://ik.imagekit.io/certopus/extras/gear.svg"
                      alt="settings"
                      className="h-5 mx-1"
                    />
                    {">"}
                    <span className="ml-1 font-semibold text-blue-600">
                      See all settings
                    </span>
                  </li>
                  <li className="w-full">
                    2. Scroll down to the Signature section and open an existing
                    signature or create a new one
                  </li>
                  <li className="flex items-center">
                    3. Click{" "}
                    <img
                      src="https://ik.imagekit.io/certopus/extras/image_icon_material.svg"
                      alt="picture"
                      className="h-5 mx-1"
                    />
                    {">"}{" "}
                    <span className="ml-1 font-semibold text-blue-600">
                      Web Address (URL)
                    </span>
                  </li>
                  <li>
                    4. Paste the image URL for your Credential given below
                  </li>
                  <li>
                    5. Make sure it redirects to your Credential <br />
                    <span className="text-sm italic">({href})</span>
                  </li>
                </ul>
                <hr className="my-4" />
                <div>
                  {data.type === "certificate" || data.type === "both" ? (
                    <div className="flex w-full">
                      <img
                        className="w-16 h-10"
                        src={image || ""}
                        alt="Certi Image"
                      />
                      <div
                        className="flex items-center bg-[#F2F8FF] w-full max-w-full ml-2 rounded-lg border border-[#CCD2D9] cursor-pointer"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            `${cdnUrl}images/${id}.jpeg`
                          );
                        }}
                      >
                        <span className="w-full pl-2 overflow-hidden text-sm whitespace-nowrap">
                          {`${cdnUrl}images/${id}.jpeg`}
                        </span>
                        <img
                          className="w-5 mx-3"
                          src="https://img.icons8.com/copy"
                          alt="Copy"
                        />
                      </div>
                    </div>
                  ) : null}
                  {data.type === "badge" || data.type === "both" ? (
                    <div className="flex w-full mt-5">
                      <img
                        className="object-contain w-16 h-10"
                        src={`${baseUrl}obi/generate_baked_badge/${id}`}
                        alt="Badge Image"
                      />
                      <div
                        className="flex items-center bg-[#F2F8FF] w-full ml-2 rounded-lg border border-[#CCD2D9] cursor-pointer"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            `${baseUrl}obi/generate_baked_badge/${id}`
                          );
                        }}
                      >
                        <span className="w-full pl-2 overflow-hidden text-sm whitespace-nowrap">
                          {`${baseUrl}obi/generate_baked_badge/${id}`}
                        </span>
                        <img
                          className="w-5 mx-3"
                          src="https://img.icons8.com/copy"
                          alt="Copy"
                        />
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Additional content for Gmail Signature */}
              </TabsContent>
              <TabsContent value="Outlook">
                {/* Content for Outlook Signature */}
                <ul className="p-4 text-lg text-gray-800 font-sourceSansPro">
                  <li className="flex items-center">
                    1. Open Outlook and click on{" "}
                    <span className="mx-1 font-semibold text-blue-600">
                      New Email
                    </span>
                    {">"}
                    <span className="ml-1 font-semibold text-blue-600">
                      Signatures...
                    </span>
                  </li>
                  <li>2. Add a New Signature</li>
                  <li className="flex items-center">
                    3. Download image(s) for signature given below
                  </li>
                  <li>4. Insert the image into your signature</li>
                  <li>
                    5. Make sure it redirects to your Credential <br />
                    <span className="text-sm italic">({href})</span>
                  </li>
                </ul>
                <hr className="my-4" />
                <div className="flex">
                  {data.type === "certificate" || data.type === "both" ? (
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href={`${cdnUrl}pdfs/${id}.pdf`}
                      className="flex flex-col cursor-pointer"
                    >
                      <img
                        className="h-16"
                        src={image || ""}
                        alt="Certi Image"
                      />
                      <div className="flex items-center justify-center">
                        <img
                          src="https://img.icons8.com/color/download"
                          alt="download"
                          className="h-2"
                        />
                        <span className="ml-1 text-xs text-blue-600">
                          Download Certificate Image
                        </span>
                      </div>
                    </a>
                  ) : null}
                  {data.type === "badge" || data.type === "both" ? (
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href={`${baseUrl}obi/generate_baked_badge/${id}`}
                      className="flex flex-col cursor-pointer ml-7"
                    >
                      <img
                        className="object-contain h-16"
                        src={`${baseUrl}obi/generate_baked_badge/${id}`}
                        alt="Badge Image"
                      />
                      <div className="flex items-center justify-center">
                        <img
                          src="https://img.icons8.com/color/download"
                          alt="download"
                          className="h-2"
                        />
                        <span className="ml-1 text-xs text-blue-600">
                          Download Badge Image
                        </span>
                      </div>
                    </a>
                  ) : null}
                </div>
              </TabsContent>
              <TabsContent value="Image">
                {/* Content for Image */}
                <ul className="p-4 text-lg text-gray-800 font-sourceSansPro">
                  <li className="flex items-center">
                    1. Open the image URL for your Credential given below
                  </li>
                  <li>2. Insert the image into your signature</li>
                  <li>
                    3. Make sure it redirects to your Credential <br />
                    <span className="text-sm italic">({href})</span>
                  </li>
                </ul>
                <hr className="my-4" />
                <div className="flex">
                  {data.type === "certificate" || data.type === "both" ? (
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href={`${cdnUrl}pdfs/${id}.pdf`}
                      className="flex flex-col cursor-pointer"
                    >
                      <img
                        className="h-16"
                        src={image || ""}
                        alt="Certi Image"
                      />
                      <div className="flex items-center justify-center">
                        <img
                          src="https://img.icons8.com/color/download"
                          alt="download"
                          className="h-2"
                        />
                        <span className="ml-1 text-xs text-blue-600">
                          Download Certificate Image
                        </span>
                      </div>
                    </a>
                  ) : null}
                  {data.type === "badge" || data.type === "both" ? (
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href={`${baseUrl}obi/generate_baked_badge/${id}`}
                      className="flex flex-col cursor-pointer ml-7"
                    >
                      <img
                        className="object-contain h-16"
                        src={`${baseUrl}obi/generate_baked_badge/${id}`}
                        alt="Badge Image"
                      />
                      <div className="flex items-center justify-center">
                        <img
                          src="https://img.icons8.com/color/download"
                          alt="download"
                          className="h-2"
                        />
                        <span className="ml-1 text-xs text-blue-600">
                          Download Badge Image
                        </span>
                      </div>
                    </a>
                  ) : null}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Popup>

        {/* Physical Certificate Order Card - Fully clickable */}
        {data.showOrderCertificate && abTestVariant === "tile" && (
          <a
            href={`https://api.certifyd.co/credential/${id}?platform=certopus&variant=${
              variant[
                data?.assets.certificate_width +
                  "x" +
                  data?.assets.certificate_height
              ]
            }`}
            target="_blank"
            rel="noreferrer"
            onClick={() => track(id + "-" + abTestVariant, "order")}
            className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-2.5 shadow-sm hover:shadow-md hover:bg-white/95 transition-all active:scale-95 w-[calc(50%-0.25rem)] md:w-auto"
          >
            <div className="relative shrink-0">
              <img
                src={
                  "https://ik.imagekit.io/yfetaruyc/certifyd%20blue_fBWX-K4HI.png?updatedAt=1751011639949&tr=w-90"
                }
                alt="Certifyd Logo"
                className="object-contain w-10 h-10 rounded"
              />
              <div className="absolute w-2 h-2 bg-red-500 rounded-full -top-1 -right-1" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">
                Premium Physical Copy
              </p>
              <p className="text-xs text-gray-500 truncate">Get Now</p>
            </div>

            <div className="text-gray-400 shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </a>
        )}
      </div>
    );
  }
  function CertInfoCard() {
    return (
      <div
        className={styles.showCase}
        style={
          {
            flexGrow: "1",
            "--border-color": baseColor,
          } as React.CSSProperties
        }
      >
        {/* Event Text  */}
        <h3 className={`${styles.issueFont2} font-sourceSansPro`}>{data.for}</h3>
        <div className={styles.vertDivider + " " + styles.showM}></div>
        {/* Issue Name */}

        <div style={{ cursor: "pointer" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px", // Add spacing between elements
            }}
          >
            {/* Organisation Image or Placeholder */}
            {data.organisationImage === "" ? (
              <div
                className={`${styles.leading} ${styles.ctaBtn__text}`}
                style={{
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#ccc", // Optional placeholder background
                }}
              >
                <span style={{ color: "white" }}>
                  {data.by[0].toUpperCase()}
                </span>
              </div>
            ) : (
              <img
                style={{
                  height: "40px",
                  width: "40px",
                  objectFit: "contain",
                }}
                src={data.organisationImage}
                alt="organisation"
              />
            )}

            {/* Text and Link */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Link
                href={
                  isCustom
                    ? "/credentials"
                    : data.website || "https://certopus.com"
                }
              >
                <h4
                  className={`${styles.link} font-sourceSansPro`}
                  style={{
                    fontSize: "16px",
                    margin: 0,
                    whiteSpace: "nowrap", // Prevents text wrapping
                  }}
                >
                  {data.by}
                </h4>
              </Link>
              {data.status === "verified" ? (
                <img
                  src="/images/icon/verification-badge.svg"
                  alt="verified tag"
                  width={20}
                  height={20}
                  title="Verified Certificate Issuer"
                />
              ) : (
                <img
                  src="/images/icon/warning.gif"
                  alt="verified tag"
                  width={20}
                  height={20}
                  title="Caution: This certificate issuer is not verified"
                />
              )}
            </div>
          </div>
        </div>

        {/* ------------------------------------- */}

        {/* -------------------------------------------- */}

        {/* Issued To */}
        <div
          className="row flex-nowrap align-items-center"
          style={{
            cursor: "pointer",
            lineHeight: "1.2rem",
            margin: "0",
            marginTop: "10px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {data.recipientPhoto ? (
            <img
              src={data.recipientPhoto}
              className={styles.leading}
              style={{ marginRight: "8px" }}
            ></img>
          ) : (
            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${
                data.to || "UN"
              }`}
              className={styles.leading}
              style={{ marginRight: "8px" }}
            ></img>
          )}
          <div>
            <div className={`${styles.issueFont} font-sourceSansPro`} style={{ fontSize: "12px" }}>
              {t("IssuedTo")}
            </div>
            <div className={`${styles.issueFont2} font-sourceSansPro`} style={{ fontSize: "16px" }}>
              {data.to}
            </div>
            {data.showWallet && (
              <Link href={walletLink}>
                <span className={`${styles.link} font-sourceSansPro`} style={{ fontSize: "12px" }}>
                  {t("CredentialWallet")}
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  function CertImage() {
    const [loaded, setLoaded] = useState(false);
    const onLoadCallBack = (e: any) => {
      setLoaded(true);
      // @ts-ignore
      typeof onLoad === "function" && onLoad(e);
    };
    const loading = isLoading || !loaded;
    return (
      <div
        style={{
          height: "auto",
          maxHeight: "416px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          background: baseColor + "10",
          borderRadius: "8px",
          overflow: "hidden",
        }}
        className="w-full sm:max-w-full lg:max-w-screen-lg"
      >
        {currentImage && (
          <img
            src={currentImage}
            className={`${styles.certi} w-full h-auto rounded-lg object-contain max-h-[350px] sm:max-h-[200px] `}
            alt={data?.to ?? "Certificate"}
            style={{
              borderRadius: "8px",
              objectFit: "contain",
              maxHeight: "416px",
              minHeight: "18.75rem", // Set a minimum height for vertical certificates
              minWidth: "20rem", // Set a minimum width for vertical certificates
              maxWidth: "90%", // Set a maximum width for horizontal certificates
            }}
            onLoad={onLoadCallBack}
          />
        )}
        {loading && (
          <div
            className="d-flex justify-content-center align-items-center position-absolute"
            style={{ height: "416px", width: "100%" }}
          >
            <div
              className={styles.loader}
              style={{
                // @ts-ignore
                "--color": baseColor,
              }}
            >
              <svg viewBox="0 0 80 80">
                <rect x="8" y="8" width="64" height="64"></rect>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }
  function GradBg({ className }: { className?: string }) {
    return (
      <div className={turbo.container + " " + className}>
        <div
          style={{
            position: "absolute",
            zIndex: 100,
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(to top, transparent 0px, white 50%)",
          }}
        />
        <div
          // className={styles.safari}
          style={{
            // transform: "rotateX(75deg)",
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <div
            className={turbo.lines}
            style={{
              backgroundImage: `url(${data?.background || ""})`,
            }}
          />
        </div>
      </div>
    );
  }
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const { id } = ctx.params as any;

  if (!id) {
    return {
      notFound: true,
    };
  }

  const sanitizedId: string = id.split("#").join("");
  // Read query params
  const { celebrate } = ctx.query;
  const host = ctx.req.headers.host;

  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);

  var data: any = {};
  try {
    data = await (
      await fetch(baseUrl + "certificates/" + sanitizedId, {
        method: "GET",
        mode: "cors",
      })
    ).json();
  } catch (error) {
    console.log("fetch_error", error);
    data = { domainValid: false }; // Ensure domainValid is set
  }
  data.celebrate = celebrate === "true";
  const bucket = process.env.NEXT_PUBLIC_BUCKET;

  let walletLink = `/wallet/${data.walletId}`;

  console.log(data, host, walletLink);
  // redirect user to their customdomain if added
  if (
    // host === "localhost:3000" ||
    (host?.includes(".vercel.app") || host === "certopus.com") &&
    data.domain !== host &&
    data.message != "failed" &&
    data.domain !== undefined &&
    data.domainValid
  ) {
    let locale = data?.locale || "en";
    if (locale === "pt-br") locale = "pt-BR";
    console.log(
      "redirectin to " + `https://${data.domain}/${locale}/c/${sanitizedId}`
    );
    return {
      redirect: {
        permanent: false,
        destination: `https://${data.domain}/${locale}/c/${sanitizedId}`,
      },
    };
  }
  const isCustom: boolean = data.domainValid && !host?.includes("certopus");
  return {
    props: {
      data,
      id: sanitizedId,
      walletLink,
      isCustom: isCustom || false,
      ...lang,
    },
  };
};

function track(id: string, type: string) {
  if (typeof window !== "undefined") {
    if (window.gtag) {
      window.gtag("event", "share", {
        event_category: type,
        event_label: id,
      });
    }
    if (window.customDataLayer) {
      window.customDataLayer.push({
        event: "share",
        event_category: type,
        event_label: id,
      });
    }
  }
  fetch(baseUrl + "analytics", {
    method: "POST",
    mode: "cors",
    body: JSON.stringify({
      id,
      type,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export default CertificatePage;

function getLinkedinIcon(color: string) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      x="0px"
      y="0px"
      width="20"
      height="20"
      viewBox="0 0 50 50"
      fill={color}
      className={styles.ctaBtn__leading}
    >
      <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56c3.97,0,7.19,2.73,7.19,8.26V39z"></path>
    </svg>
  );
}

function getPdfIcon(color: string) {
  return (
    <svg
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 30 30"
      width="20px"
      height="20px"
      className={styles.ctaBtn__leading}
    >
      <path d="M 7 3 C 5.895 3 5 3.895 5 5 L 5 26 C 5 27.105 5.895 28 7 28 L 23 28 C 24.105 28 25 27.105 25 26 L 25 10.5 C 25 10.235 24.895031 9.9809688 24.707031 9.7929688 L 18.207031 3.2929688 C 18.019031 3.1049688 17.765 3 17.5 3 L 7 3 z M 17 4.9042969 L 23.095703 11 L 18 11 C 17.448 11 17 10.552 17 10 L 17 4.9042969 z M 14.078125 12.300781 C 14.621125 12.300781 15.076375 12.530266 15.359375 12.947266 C 15.587375 13.281266 15.697266 13.710719 15.697266 14.261719 C 15.697266 15.206719 15.274234 16.690297 14.615234 18.279297 C 14.933234 19.000297 15.304219 19.714281 15.699219 20.363281 C 16.617219 20.369281 17.879203 20.452828 18.908203 20.798828 C 20.389203 21.294828 20.701172 22.110984 20.701172 22.708984 C 20.700172 23.569984 20.001797 24.5 18.466797 24.5 C 17.331797 24.5 16.066609 23.348484 14.974609 21.771484 C 14.178609 21.797484 13.422516 21.875187 12.728516 21.992188 C 11.456516 24.073187 10.015016 25.701172 8.9160156 25.701172 C 7.7080156 25.701172 7.3007812 24.507891 7.3007812 23.962891 C 7.3007812 22.249891 9.4673281 21.237187 11.861328 20.742188 C 12.313328 19.971187 12.750906 19.137547 13.128906 18.310547 C 12.571906 16.929547 12.228516 15.579172 12.228516 14.576172 C 12.228516 13.940172 12.359188 13.425016 12.617188 13.041016 C 12.939187 12.563016 13.459125 12.300781 14.078125 12.300781 z M 14.076172 13.699219 C 13.859172 13.699219 13.810344 13.773266 13.777344 13.822266 C 13.721344 13.905266 13.626953 14.114172 13.626953 14.576172 C 13.626953 15.088172 13.72925 15.687125 13.90625 16.328125 C 14.16825 15.510125 14.317875 14.765781 14.296875 14.175781 C 14.280875 13.699781 14.166172 13.699219 14.076172 13.699219 z M 16.705078 21.804688 C 17.348078 22.592688 17.976844 23.099609 18.464844 23.099609 C 19.040844 23.099609 19.298828 22.903031 19.298828 22.707031 C 19.299828 22.523031 18.971891 22.294047 18.462891 22.123047 C 18.000891 21.968047 17.397078 21.860688 16.705078 21.804688 z M 10.748047 22.474609 C 9.4830469 22.901609 8.6992188 23.456937 8.6992188 23.960938 C 8.7002187 23.960938 8.7560625 24.300781 8.9140625 24.300781 C 9.2940625 24.273781 9.9860469 23.548609 10.748047 22.474609 z" />
    </svg>
  );
}

function getOrderIcon(color: string) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={color}
      className={styles.ctaBtn__leading}
    >
      <path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm4.5,13.5H7.5V11h9ZM12,4A8,8,0,1,1,4,12,8,8,0,0,1,12,4Z" />
    </svg>
  );
}

const variant: any = {
  "1596x1200": "standard-landscape",
  "1200x1596": "standard-portrait",
  "1123x797": "a4-landscape",
  "797x1123": "a4-portrait",
  "1056x816": "us-letter-landscape",
  "816x1056": "us-letter-portrait",
};
