import React, { useEffect, useState } from "react";
import Head from "next/head";
import styles from "../../styles/Organisation.module.sass";
import verifyStyles from "../../styles/Verify.module.sass";
import HeaderVerify from "../../components/header/verify/HeaderVerify";
import VerifyFooter from "../../components/footer/VerifyFooter";
import Link from "next/link";
import { useTranslation, Trans } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { Card } from "./index";
import NotFound from "../404";
import { GetServerSideProps } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const bucketUrl = process.env.NEXT_PUBLIC_BUCKET || "";
const cdnUrl = bucketUrl.includes("certopus.")
  ? "https://d1zpw5mq5bnzyn.cloudfront.net/"
  : bucketUrl;

interface CredentialPageProps {
  org: {
    color?: string;
    metaTitle?: string;
    favicon?: string;
    js?: string;
    logo?: string;
    banner?: string;
    ctaLink?: string;
    ctaText?: string;
    website?: string;
    name?: string;
    metaKeywords?: string;
    metaImage?: string;
    metaDescription?: string;
  };
  categories: Array<any>;
  isCustom: boolean;
  details: {
    type: string;
    primary: number;
    id: string;
    publicName: string;
    description: string;
    criteria?: string;
    skills: string[];
    cta?: string;
  };
  baseColor: string;
  index: number;
}

function CredentialPage({
  org,
  categories,
  isCustom,
  details,
}: CredentialPageProps) {
  const baseColor = "#" + (org?.color?.substring(2) || "ff6e30");
  const { t } = useTranslation(["common"]);
  useEffect(() => {
    document.body.className = styles.bg;
    document.documentElement.style.setProperty("--red-light", baseColor);
  });

  if (!org)
    return (
      <NotFound
        message="Organization not found"
        subtitle="Please check the URL or contact support."
      />
    );

  return (
    <div
      className={"font-source-sans-pro"}
      style={
        {
          "--red-light": baseColor,
          overflowX: "hidden",
        } as React.CSSProperties
      }
    >
      <Head>
        <title>
          {isCustom
            ? org?.metaTitle || "Credentials"
            : "Certopus | Credentials"}
        </title>
        {org?.favicon && <link rel="icon" href={org?.favicon} />}
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content={org?.metaTitle} />
        <meta property="keywords" content={org?.metaKeywords} />
        <meta property="og:image" content={org?.metaImage} />
        <meta property="og:description" content={org?.metaDescription} />
      </Head>
      {isCustom && org?.js && (
        <div dangerouslySetInnerHTML={{ __html: `${org?.js}` }} />
      )}
      <HeaderVerify
        logo={org?.logo ? org?.logo : "/images/logo/certopus_logo.svg"}
        isCustom={isCustom}
        isVerify={true}
        ctaLink={org?.ctaLink || ""}
        ctaText={org?.ctaText || ""}
        website={org?.website || ""}
      />
      <div className={styles.header}>
        <div className={styles.banner}>
          <img
            src={
              org?.banner ||
              "https://ik.imagekit.io/yfetaruyc/fd8490fc-3e98-4ede-b939-403ff174687f_DG9lPVshP.webp?updatedAt=1700639002464&tr=w-1080%2Ch-566%2Cfo-auto"
            }
            alt="Organization Banner"
          />
        </div>
        <div className={styles.logo}>
          <img src={org?.logo} alt="Organization Logo" />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          marginTop: "30px",
          justifyContent: "center",
        }}
      >
        {/* credential preview */}
        <div
          className="relative w-[200px] sm:w-[200px] md:w-[300px] lg:w-[400px] aspect-square flex justify-center items-center rounded-lg m-5 backdrop-blur-lg"
          style={{
            backgroundColor: `${baseColor}1A`,
          }}
        >
          {details.type !== "badge" && details.primary === 0 && (
            <ImageWithCheck
              src={cdnUrl + "uploads/preview/" + details.id}
              alt="CertificateImage"
              fallback="https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
              style={{
                objectFit: "contain",
                maxHeight: "100%",
                borderRadius: "6px",
              }}
            />
          )}

          {details.type !== "certificate" && details.primary === 1 && (
            <ImageWithCheck
              src={cdnUrl + "uploads/preview/" + details.id + "badge"}
              alt="BadgeImage"
              fallback="https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
              style={{
                objectFit: "contain",
                maxHeight: "100%",
                borderRadius: "6px",
              }}
            />
          )}
        </div>

        {/* credential details */}
        <div
          className={styles.credentialDetails}
          style={{
            margin: "20px",
          }}
        >
          <div
            style={{
              margin: "20px 0",
            }}
          ></div>
          <h3 style={{ fontSize: "2rem" }}>{details.publicName}</h3>
          <div
            style={{
              margin: "20px 0",
            }}
          ></div>
          <h6 style={{ color: "#80868B", marginBottom: "5px" }}>
            {t("CredentialDescription")}
          </h6>
          <div className={styles.desctext} style={{ fontWeight: "600" }}>
            {details.description}
          </div>
          <div
            style={{
              margin: "20px 0",
            }}
          ></div>

          <h6 style={{ color: "#80868B", marginBottom: "5px" }}>
            {t("EarningCriteria")}
          </h6>
          <div className={styles.desctext} style={{ fontWeight: "600" }}>
            {details?.criteria || ""}
          </div>
          <div
            style={{
              margin: "20px 0",
            }}
          ></div>

          {/* skills */}
          <h6 style={{ color: "#80868B" }}>{t("Skills")}</h6>
          <div className="row" style={{ margin: "0" }}>
            {details.skills.map((skill) => {
              return (
                <a
                  href={
                    "https://www.linkedin.com/jobs/search/?keywords=" + skill
                  }
                >
                  <p
                    className={styles.roundedBorder}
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
          <div
            style={{
              margin: "20px 0",
            }}
          ></div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Link
              href={details.cta || org?.website || "#"}
              target="_blank"
              rel="noreferrer"
            >
              <div
                className={styles.ctaBtn}
                style={
                  {
                    // @ts-ignore
                    "--color": baseColor,
                  } as React.CSSProperties
                }
              >
                <div className={styles.ctaBtn__text}>Earn</div>
              </div>
            </Link>
            <Link
              href={"/credentials"}
              style={{
                marginLeft: "20px",
                color: baseColor,
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              View all credentials →
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.similarCredMargin}>
        <h5>Similar Certificates and Badges by {org?.name}</h5>
        {categories?.length > 0 ? (
          <div className={styles.grid}>
            {categories.map((category, index) => (
              <Card
                category={category}
                org={org}
                baseColor={baseColor}
                index={index}
                key={index}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              marginTop: "40px",
            }}
          >
            No similar Certificates or Badges to show
          </div>
        )}
      </div>

      <footer
        className={verifyStyles.footer}
        style={{
          position: "relative",
        }}
      >
        <div className="lg-container">
          {/* <div className={"container py-4 footer"}> */}
          <VerifyFooter data={org} t={t} />
          {/* </div> */}
        </div>
      </footer>
    </div>
  );
}

const ImageWithCheck: React.FC<{
  src: string;
  fallback: string;
  alt: string;
  style?: React.CSSProperties;
}> = ({ src, fallback, alt, style }) => {
  const [imgSrc, setImgSrc] = useState<string>("");

  useEffect(() => {
    fetch(src)
      .then((res) => {
        if (res.ok) {
          setImgSrc(src);
        } else {
          setImgSrc(fallback);
        }
      })
      .catch(() => setImgSrc(""));
  }, [src, fallback]);

  if (!imgSrc) {
    return <></>;
  }
  return <img src={imgSrc} alt={alt} style={style} />;
};
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  // @ts-ignore
  const id = ctx.params?.id?.split("#").join("");
  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);
  let eventId = "";
  let categoryId = "";

  try {
    if (id && id.includes("_")) {
      const [event, category] = id.split("_");
      eventId = event;
      categoryId = category;
    } else {
      throw new Error("Invalid id format");
    }
  } catch (err) {
    console.error(err);
    return {
      props: {
        isCustom: false,
        ...lang,
      },
    };
  }
  const host = ctx.req.headers.host;

  console.log(host);
  if (host?.includes("certopus")) {
    return {
      props: {
        isCustom: false,
        ...lang,
      },
    };
  }
  if (host?.includes("localhost")) {
    return {
      props: {
        isCustom: false,
        ...lang,
      },
    };
  }
  var resp: any = {};
  try {
    resp = await (
      await fetch(
        baseUrl +
          "whitelabel/creds" +
          "?host=" +
          host +
          "&eventId=" +
          eventId +
          "&categoryId=" +
          categoryId,
        {
          method: "GET",
          mode: "cors",
        }
      )
    ).json();
    console.log(resp);
    if (resp) {
      return {
        props: {
          org: resp.data,
          categories: resp.categories,
          details: { ...resp.details, id: categoryId },
          isCustom: true,
          ...lang,
        },
      };
    }
  } catch (err) {
    console.log("[error]", err);
    return {
      props: {
        isCustom: false,
        ...lang,
      },
    };
  }
  return {
    props: {
      isCustom: false,
      ...lang,
    },
  };
};

export default CredentialPage;
