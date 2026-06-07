import React, { useEffect, useState } from "react";
import Head from "next/head";
import styles from "../../styles/Organisation.module.sass";
import verifyStyles from "../../styles/Verify.module.sass";
import HeaderVerify from "../../components/header/verify/HeaderVerify";
import VerifyFooter from "../../components/footer/VerifyFooter";
import Link from "next/link";
import { useTranslation, Trans } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import NotFound from "../404";
import { useRouter } from "next/router";
import { NextPage } from "next";
import { GetServerSideProps } from "next";

interface OrganisationPageProps {
  org: any;
  categories: any[];
  pathways: any[];
  isCustom: boolean;
}

interface ApiResponse {
  data?: any;
  categories?: any[];
  pathways?: any[];
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const bucketUrl = process.env.NEXT_PUBLIC_BUCKET || "";
const cdnUrl = bucketUrl.includes("certopus.")
  ? "https://d1zpw5mq5bnzyn.cloudfront.net/"
  : bucketUrl;

const OrganisationPage: NextPage<OrganisationPageProps> = ({
  org,
  categories,
  pathways,
  isCustom,
}) => {
  const baseColor = "#" + (org?.color?.substring(2) || "ff6e30");
  const [isCredentialView, setIsCredentialView] = useState<boolean>(true);
  const { t } = useTranslation(["common"]);

  useEffect(() => {
    document.body.className = styles.bg;
    // Set the CSS variable on :root
    document.documentElement.style.setProperty("--red-light", baseColor);
  });

  if (!org)
    return (
      <NotFound
        message="Organization not found"
        subtitle="Please check the URL or try again."
      />
    );

  return (
    <div
      className={"font-source-sans-pro"}
      style={
        {
          "--red-light": baseColor,
        } as React.CSSProperties
      }
    >
      <Head>
        <title>{isCustom ? org?.metaTitle || org?.name : "Certopus"}</title>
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
              "https://image.lexica.art/full_webp/fd8490fc-3e98-4ede-b939-403ff174687f"
            }
            alt="Organization Banner"
          />
        </div>
        <div className={styles.logo}>
          <img src={org?.logo} alt="Organization Logo" />
        </div>
      </div>
      <div className={styles.details}>
        <h3 className={styles.h3}>
          {org?.name}
          {org.status === "verified" && (
            <img
              className="ml-2 d-inline"
              src="/images/icon/verification-badge.svg"
              alt="verified tag"
              width={20}
              height={20}
              title="Verified Certificate Issuer"
              onToggle={() => {
                /* handle toggle event */
              }}
            />
          )}
        </h3>

        <p>{org?.description}</p>
        <div
          className="social-media"
          style={{
            display: "flex",
            marginTop: "8px",
            alignItems: "center",
          }}
        >
          {org?.facebook && (
            <a className="mx-1" href={org.facebook}>
              <img
                src="/images/icon/facebook-black.svg"
                alt="facebook"
                width={20}
              />
            </a>
          )}
          {org?.twitter && (
            <a className="mx-1" href={org.twitter}>
              <img
                src="/images/icon/twitter-black.svg"
                alt="twitter"
                width={18}
              />
            </a>
          )}
          {org?.linkedIn && (
            <a className="mx-1" href={org?.linkedIn}>
              <img
                src="/images/icon/linkedin-black.svg"
                alt="linkedin"
                width={20}
              />
            </a>
          )}
          {org?.instagram && (
            <a className="mx-1" href={org?.instagram}>
              <img src="/images/icon/instagram-black.svg" alt="instagram" />
            </a>
          )}
          {org?.yt && (
            <a className="mx-1" href={org?.yt}>
              <img src="/images/icon/youtube-black.svg" alt="youtube" />
            </a>
          )}
        </div>
        {/* Switch between credentialView and pathwayView */}
        <div
          style={{
            display: "flex",
            marginTop: "20px",
            flexDirection: "row",
          }}
        >
          <div
            onClick={() => setIsCredentialView(true)}
            style={{
              color: isCredentialView ? baseColor : "#000",
              padding: "6px",
              cursor: "pointer",
              borderBottom: isCredentialView
                ? `2px solid ${baseColor}`
                : "2px solid transparent",
              transition: "border-bottom 0.3s",
            }}
          >
            Credentials
          </div>
          <div
            onClick={() => setIsCredentialView(false)}
            style={{
              color: !isCredentialView ? baseColor : "#000",
              padding: "6px",
              cursor: "pointer",
              borderBottom: !isCredentialView
                ? `2px solid ${baseColor}`
                : "2px solid transparent",
              transition: "border-bottom 0.3s",
            }}
          >
            Pathways
          </div>
        </div>

        {isCredentialView ? (
          categories?.length > 0 ? (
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
              No public Certificates or Badges to show
            </div>
          )
        ) : pathways?.length > 0 ? (
          <div className={styles.grid}>
            {pathways.map((pathway, index) => (
              <PathwayCard
                pathway={pathway}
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
            No public Pathways to show
          </div>
        )}
      </div>

      <footer className={verifyStyles.footer}>
        <div className="lg-container">
          {/* <div className={"container py-4 footer"}> */}
          <VerifyFooter data={org} t={t} />
          {/* </div> */}
        </div>
      </footer>
    </div>
  );
};

interface CardProps {
  category: any; // Replace 'any' with the actual type if known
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
  baseColor: string;
  index: number; // Ensure index is included if used
}

function Card({ category, org, baseColor, index }: CardProps) {
  const router = useRouter();
  return (
    <div
      onClick={() => {
        router.push(`/credentials/${category.eventId}_${category.id}`);
      }}
      key={index}
      className={styles.subStageCard}
    >
      <div
        className="row"
        style={{
          display: "flex",
          margin: "0",
          flexWrap: "nowrap",
        }}
      >
        <div
          className={styles.subStageLeading}
          style={{
            backgroundColor: baseColor + "10",
          }}
        >
          {category.type !== "badge" && category.primary === 0 && (
            <ImageWithCheck
              src={cdnUrl + "uploads/preview/" + category.id}
              alt="CertificateImage"
              fallback="https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
              style={{
                width: "230px",
                objectFit: "contain",
                height: "120px",
                borderRadius: "6px",
              }}
            />
          )}
          {category.type !== "certificate" && category.primary === 1 && (
            <ImageWithCheck
              src={cdnUrl + "uploads/preview/" + category.id + "badge"}
              alt="BadgeImage"
              fallback="https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
              style={{
                objectFit: "contain",
                width: "100px",
                height: "100px",
                borderRadius: "6px",
              }}
            />
          )}
        </div>
        <div
          style={{
            width: "8px",
            minWidth: "8px",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: "1",
            justifyContent: "space-between",
          }}
        >
          <h5 className={styles.stageTitle}>{category.publicName}</h5>
          <span
            className={styles.stageSubTitle}
            style={{
              marginTop: "4px",
            }}
          >
            {category.description}
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "row-reverse",
              padding: "8px 0",
            }}
          >
            <Link href={category.cta || org?.website || "#"}>
              <div
                className={styles.badgePill}
                style={{
                  color: baseColor,
                  border: "0.5px solid " + baseColor,
                }}
              >
                EARN
                <img
                  className="ml-1 d-inline"
                  width="12"
                  height="12"
                  src={`https://img.icons8.com/fluency-systems-regular/48/${baseColor.replace(
                    "#",
                    ""
                  )}/trophy--v1.png`}
                  alt="trophy"
                />
              </div>
            </Link>
            <Link href={`/credentials/${category.eventId}_${category.id}`}>
              <div
                className={styles.badgePill}
                style={{
                  color: "#231F20",
                  border: "0.5px solid #231F20",
                }}
              >
                OPEN
                <img
                  className="ml-1 d-inline"
                  width="12"
                  height="12"
                  src="https://img.icons8.com/fluency-systems-filled/48/share-rounded.png"
                  alt="share-rounded"
                />
              </div>
            </Link>
          </div>
        </div>
        {/* Required mark */}
        {/* {subStage.required && (
          <img
            src="https://img.icons8.com/arcade/64/sparkling.png"
            alt="Required"
            style={{
              width: "20px",
              height: "20px",
            }}
          />
        )} */}
      </div>
    </div>
  );
}

export { Card };

interface PathwayCardProps {
  pathway: any;
  baseColor: string;
  index: number;
}

function PathwayCard({ pathway, baseColor, index }: PathwayCardProps) {
  const router = useRouter();
  return (
    <div
      key={index}
      className={styles.subStageCard}
      onClick={() => {
        router.push(`/public-pathways/${pathway.id}`);
      }}
    >
      <div
        className="row"
        style={{
          display: "flex",
          margin: "0",
          flexWrap: "nowrap",
        }}
      >
        <div
          className={styles.subStageLeading}
          style={{
            backgroundColor: baseColor + "10",
          }}
        >
          <img
            src={
              pathway.image ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${
                pathway.title || "UN"
              }`
            }
            alt="PathwayImage"
            style={{
              objectFit: "contain",
              width: "100px",
              height: "100px",
              borderRadius: "6px",
            }}
          />
        </div>
        <div
          style={{
            width: "8px",
            minWidth: "8px",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: "1",
            justifyContent: "space-between",
          }}
        >
          <h5 className={styles.stageTitle}>{pathway.title}</h5>
          <span
            className={styles.stageSubTitle}
            style={{
              marginTop: "4px",
              paddingLeft: "0.19rem",
            }}
          >
            {pathway.credentials.length} Credentials
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "row-reverse",
              padding: "8px 0",
            }}
          >
            <Link href={`/public-pathways/${pathway.id}`}>
              <div
                className={styles.badgePill}
                style={{
                  color: "#231F20",
                  border: "0.5px solid #231F20",
                }}
              >
                OPEN
                <img
                  className="ml-1 d-inline"
                  width="12"
                  height="12"
                  src="https://img.icons8.com/fluency-systems-filled/48/share-rounded.png"
                  alt="share-rounded"
                />
              </div>
            </Link>
          </div>
        </div>
        {/* Required mark */}
        {/* {subStage.required && (
          <img
            src="https://img.icons8.com/arcade/64/sparkling.png"
            alt="Required"
            style={{
              width: "20px",
              height: "20px",
            }}
          />
        )} */}
      </div>
    </div>
  );
}

const ImageWithCheck: React.FC<{
  src: string;
  fallback: string;
  alt: string;
  style?: React.CSSProperties;
}> = ({ src, fallback, alt, style }) => {
  const [imgSrc, setImgSrc] = useState(fallback);

  useEffect(() => {
    fetch(src)
      .then((res) => {
        if (res.ok) {
          setImgSrc(src);
        } else {
          setImgSrc(fallback);
        }
      })
      .catch(() => setImgSrc(fallback));
  }, [src, fallback]);

  return <img src={imgSrc} alt={alt} style={style} />;
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const host = ctx.req.headers.host;
  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);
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
  var resp: ApiResponse;
  try {
    resp = (await (
      await fetch(baseUrl + "whitelabel/creds" + "?host=" + host, {
        method: "GET",
        mode: "cors",
      })
    ).json()) as ApiResponse;
    console.log(resp);
    if (resp.data) {
      return {
        props: {
          org: resp.data,
          categories: resp.categories,
          pathways: resp.pathways,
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

export default OrganisationPage;
