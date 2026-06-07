import React, { useMemo, useEffect, useState, FormEvent } from "react";
import { useDropzone } from "react-dropzone";
import Head from "next/head";
import styles from "../styles/Verify.module.sass";
import HeaderVerify from "../components/header/verify/HeaderVerify";
import VerifyFooter from "../components/footer/VerifyFooter";
import Script from "next/script";
import Link from "next/link";
import { useTranslation, Trans } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import { TFunction } from "next-i18next";
import { GetServerSidePropsContext } from "next";
import { ReactNode } from "react";

interface OrgData {
  expires: string;
  on: ReactNode | Iterable<ReactNode>;
  to: ReactNode | Iterable<ReactNode>;
  id: ReactNode | Iterable<ReactNode>;
  expired: boolean;
  color?: string;
  metaTitle?: string;
  favicon?: string;
  metaKeywords?: string;
  metaImage?: string;
  metaDescription?: string;
  js?: string;
  logo?: string;
  ctaLink?: string;
  ctaText?: string;
  website?: string;
  showHelp?: boolean;
  terms?: string;
  privacy?: string;
  name?: string;
  by?: string;
  facebook?: string;
  twitter?: string;
  linkedIn?: string;
  instagram?: string;
  yt?: string;
  ipfsHash?: string;
  tnx?: string;
}
interface ValidCertificateProps {
  data: OrgData; // Use the correct type for data
  t: TFunction; // Ensure 't' is included
}
interface VerifyPageProps {
  org?: OrgData;
  isCustom: boolean;
}
interface Data {
  ipfs?: string;
  content?: boolean;
  ipfsHash?: string;
  tnx?: string;
  id: string;
  expired: boolean;
  to: string;
  by: string;
  on: string;
  expires: string;
}
interface CertificateData {
  ipfs?: boolean;
  content?: boolean;
}

interface Props {
  data: CertificateData | null;
  t: (key: string) => string;
  baseColor: string;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  org?: OrgData;

  isEmbed?: boolean;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const baseStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "60px",
  border: "1px dashed rgba(44, 53, 61, 0.65)",
  borderRadius: "18px",
  backgroundColor: "#fff",
  color: "#bdbdbd",
  outline: "none",
  transition: "border .24s ease-in-out",
};

const focusedStyle = { borderColor: "#2196f3" };
const acceptStyle = { borderColor: "#00e676" };
const rejectStyle = { borderColor: "#ff1744" };

declare const QrScanner: {
  WORKER_PATH: string;
  scanImage: (canvas: HTMLCanvasElement) => Promise<string>;
};

const VerifyPage: React.FC<VerifyPageProps> = ({ org, isCustom }) => {
  const [image, setImage] = useState<string | null | undefined>(null);
  const baseColor = `#${org?.color?.substring(2) || "ff6e30"}`;
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const { t } = useTranslation(["verify", "common"]);
  const router = useRouter();
  const isEmbed = router.query.embed;

  const verify = async (qrcode: string | undefined, file: File) => {
    const formData = new FormData();
    if (qrcode) {
      formData.append(
        "id",
        qrcode.includes("id=") ? qrcode.split("id=")[1] : qrcode.split("/c/")[1]
      );
    }
    formData.append("certificate", file);

    try {
      const res = await fetch(`${baseUrl}verify`, {
        method: "POST",
        mode: "cors",
        body: formData,
      });
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    document.documentElement.style.setProperty("--red-light", baseColor);
    document.body.className = styles.bg;
  }, [baseColor]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Explicitly typed event
    // redirect to /c/id
    event.preventDefault();
    const inputElement = document.getElementById(
      "credId"
    ) as HTMLInputElement | null; // Type assertion
    if (inputElement) {
      // Check if inputElement is not null
      const id = inputElement.value.toLowerCase().trim();
      if (id.includes("@") && id.includes(".")) {
        window.location.href = `/wallet/${id}`;
        return;
      }
      window.location.href = `/c/${id}`;
    }
  };

  const { getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({
      accept: {
        "application/pdf": [".pdf", ".PDF"],
      },
      onDrop: (acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        const fileReader = new FileReader();

        fileReader.onload = async function (e: ProgressEvent<FileReader>) {
          if (!e.target?.result) return;
          const ipfsFile = e.target.result as ArrayBuffer;
          setIsLoading(true);

          const canvas = document.createElement("canvas");
          // @ts-ignore
          pdfjsLib
            .getDocument(new Uint8Array(ipfsFile))
            .promise.then((pdf: any) => {
              pdf.getPage(1).then((page: any) => {
                const viewport = page.getViewport({ scale: 2 });
                const context = canvas.getContext("2d");
                if (context) {
                  canvas.height = viewport.height;
                  canvas.width = viewport.width;
                  page
                    .render({
                      canvasContext: context,
                      viewport: viewport,
                    })
                    .promise.then(() => {
                      const image = canvas.toDataURL();
                      setImage(image);

                      QrScanner.WORKER_PATH = `${location.origin}/js/qr-scanner-worker.min.js`;
                      QrScanner.scanImage(canvas)
                        .then(async (result: string) => {
                          const png = canvas.toDataURL("image/png");
                          setImage(png);
                          await verify(result, file);
                        })
                        .catch(() => verify(undefined, file));
                    });
                }
                canvas.remove();
              });
            });
        };
        fileReader.readAsArrayBuffer(file);
      },
    });

  const style: React.CSSProperties = useMemo(
    () => ({
      ...baseStyle,
      ...(isFocused ? focusedStyle : {}),
      ...(isDragAccept ? acceptStyle : {}),
      ...(isDragReject ? rejectStyle : {}),
      flexDirection: "column" as React.CSSProperties["flexDirection"],
    }),
    [isFocused, isDragAccept, isDragReject]
  );

  return (
    <div
      className={"main-page-wrapper font-source-sans-pro"}
      style={
        {
          "--red-light": baseColor,
        } as React.CSSProperties
      }
    >
      <Head>
        <title>
          {isCustom ? org?.metaTitle || "Verify" : "Certopus | Verify"}
        </title>
        <script src="/js/qr-scanner.umd.min.js"></script>
        <script src="/js/qr-scanner-worker.min.js"></script>
        {org?.favicon && <link rel="icon" href={org?.favicon} />}
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content={org?.metaTitle} />
        <meta property="keywords" content={org?.metaKeywords} />
        <meta property="og:image" content={org?.metaImage} />
        <meta property="og:description" content={org?.metaDescription} />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.3.122/pdf.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.3.122/pdf.worker.min.js"></script>
      </Head>
      <Script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"></Script>
      {isCustom && org?.js && (
        <div dangerouslySetInnerHTML={{ __html: `${org?.js}` }} />
      )}
      {!isEmbed && (
        <HeaderVerify
          logo={org?.logo ? org?.logo : "/images/logo/certopus_logo.svg"}
          isCustom={isCustom}
          isVerify={true}
          ctaLink={org?.ctaLink || ""}
          ctaText={org?.ctaText || ""}
          website={org?.website || ""}
        />
      )}
      <div id="canvas" style={{ display: "none" }}></div>

      <h3
        data-aos="fade-up"
        data-aos-duration="800"
        className={`${styles.h3} text-center`}
        style={{
          color: baseColor,
          fontWeight: "bold",
          width: "100%",
          textAlign: "center",
        }}
      >
        {t("title")}
      </h3>

      <div className="flex flex-col md:flex-row w-full justify-center items-center py-5 space-y-5 md:space-y-0 md:space-x-5 mb-10">
        {/* File Based Verification */}
        <div
          className=" flex flex-col items-center p-10 md:w-1/2"
          data-aos="fade-up"
          data-aos-duration="2000"
        >
          <h4 className="text-center text-2xl font-medium">
            {t("fileVerification")}
          </h4>
          <h6 className="text-center text-sm my-2 text-gray-600 mb-8">
            {t("recommended")}
          </h6>

          <div
            className={`container ${baseColor}20 shadow-md rounded-6xl p-2 bg-white h-fit max-w-[70%]`}
            data-aos="fade-up"
            data-aos-duration="2000"
            style={{
              boxShadow: `0px 4px 24px ${baseColor}20`,
              borderRadius: "24px",
              padding: "8px",
              backgroundColor: "#fff",
              height: "fit-content",
              maxWidth: "55%",
            }}
          >
            {isLoading ? (
              //@ts-ignore
              <lottie-player
                className={"container"}
                src="https://assets10.lottiefiles.com/packages/lf20_xbf1be8x.json"
                background="#FFFFFF"
                speed="1"
                loop
                autoplay
              ></lottie-player>
            ) : data || image ? (
              <>
                <img
                  src={image || undefined}
                  alt="Certificate Preview"
                  className="p-8 block max-w-full border-none align-middle"
                />
              </>
            ) : (
              <div {...getRootProps({ style })}>
                <input {...getInputProps()} />
                <p>{t("uploadPdf")}</p>
              </div>
            )}
          </div>
          {data || image ? (
            <div className="flex flex-nowrap justify-center p-3 ">
              <button
                className="btn bg-primary text-white rounded-lg px-3 py-1.5"
                style={{
                  backgroundColor: baseColor,
                  border: "none",
                }}
                onClick={() => {
                  setData(null);
                  setImage(null);
                }}
              >
                {t("common:clear")}
              </button>
            </div>
          ) : (
            <></>
          )}
        </div>
        {data ? (
          <div
            className="md:w-auto flex items-center justify-center"
            style={{
              width: "200px", // Control space between containers
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className={styles.arrow}>
              <span
                style={{
                  borderBottom: `5px solid ${baseColor}`,
                  borderRight: `5px solid ${baseColor}`,
                }}
              ></span>
              <span
                style={{
                  borderBottom: `5px solid ${baseColor}`,
                  borderRight: `5px solid ${baseColor}`,
                }}
              ></span>
              <span
                style={{
                  borderBottom: `5px solid ${baseColor}`,
                  borderRight: `5px solid ${baseColor}`,
                }}
              ></span>
            </div>
          </div>
        ) : (
          <> </>
        )}
        {/* Credential ID or Email Verification */}
        <div className="flex flex-col items-center md:w-1/2 p-10  space-y-4">
          <div
            className="container"
            data-aos="fade-up"
            data-aos-duration="2000"
            style={{
              boxShadow: `0px 4px 24px ${baseColor}20`,
              borderRadius: "24px",
              padding: "8px",
              backgroundColor: "#fff",
              height: data ? "100%" : "fit-content",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            {data ? (
              data.ipfs && data.content ? (
                <ValidCertificate data={data} t={t} />
              ) : (
                <InvalidCertificate data={data} t={t} />
              )
            ) : (
              <form
                name="verify-form"
                onSubmit={handleSubmit}
                className="flex items-center justify-between w-full"
              >
                <img
                  className="w-8 h-8"
                  src={`https://img.icons8.com/ios-glyphs/90/${baseColor.replace(
                    "#",
                    ""
                  )}/search.png`}
                  alt="search"
                />
                <input
                  id="credId"
                  name="credId"
                  className="flex-1 border-0 outline-none mx-4"
                  required
                  type="text"
                  placeholder={t("enterId")}
                />
                <button type="submit">
                  <img
                    className="w-8 h-8"
                    src={`https://img.icons8.com/ios-filled/90/${baseColor.replace(
                      "#",
                      ""
                    )}/circled-right-2.png`}
                    alt="search"
                  />
                </button>
              </form>
            )}
          </div>

          {data || org?.showHelp === false ? (
            <></>
          ) : (
            <>
              <div style={{ marginTop: "12px", width: "100%" }}>
                <Link
                  legacyBehavior
                  href="https://help.certopus.com/en/articles/8432483-where-to-find-credential-id"
                >
                  <a className={styles.link}>{t("idHelp1")}</a>
                </Link>
                <Link
                  legacyBehavior
                  href="https://help.certopus.com/en/articles/8432511-how-file-based-verification-is-more-secure"
                >
                  <a className={styles.link}>{t("idHelp2")}</a>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
      {!isEmbed && (
        <footer className={styles.footer}>
          <div className="lg-container">
            {/* <div className={"container py-4 footer"}> */}

            <VerifyFooter data={org || {}} t={t} />
            {/* </div> */}
          </div>
        </footer>
      )}
    </div>
  );
};

const ValidCertificate: React.FC<ValidCertificateProps> = ({ data, t }) => {
  return (
    <div className="container p-4">
      <h5
        style={{
          fontWeight: "bold",
          color: data && data.expired === true ? "#FF6E30" : "#38CB89",
        }}
      >
        {data && data.expired === true
          ? (t("authentic.expired") as string)
          : (t("authentic.title") as string)}
      </h5>
      <div className="flex flex-nowrap pt-4 align-items-center">
        <img
          className="pr-2"
          src="https://ik.imagekit.io/certopus/tr:w-24/extras/ipfs.png"
          alt="ipfs"
        />
        <h6 className={styles.cardTextH4Thin} style={{ margin: "0" }}>
          {data.ipfsHash}
        </h6>
      </div>
      <div
        className="flex flex-nowrap pt-4 align-items-center"
        style={{ whiteSpace: "nowrap" }}
      >
        <img
          className="pr-2"
          src="https://ik.imagekit.io/certopus/tr:w-24/extras/polygon.png"
          alt="polygon"
          style={{ display: "inline-block", verticalAlign: "middle" }}
        />
        <span
          className={styles.cardTextH4Thin}
          style={{
            margin: "0",
            display: "inline-block",
            verticalAlign: "middle",
          }}
        >
          {data.tnx || (t("authentic.nftclaim") as string)}
        </span>
      </div>
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.credentialid") as string}
        </span>{" "}
        {data.id}
      </h6>
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.credentialurl") as string}
        </span>{" "}
        <Link
          style={{ color: "#0177fb" }}
          href={"https://" + window.location.host + "/c/" + data.id}
        >
          {window.location.host + "/c/" + data.id}
        </Link>
      </h6>
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.credentialholder") as string}
        </span>{" "}
        {data.to}
      </h6>
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.credentialissuer") as string}
        </span>{" "}
        {data.by}
      </h6>
      {/* <h6>Event: {data.for}</h6> */}
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.issuedate") as string}
        </span>{" "}
        {data.on}
      </h6>
      <h6 className={styles.cardTextH4Thin}>
        <span className={styles.cardTextH4}>
          {t("authentic.expireson") as string}
        </span>{" "}
        {data.expires || "N/A"}
      </h6>
    </div>
  );
};

const InvalidCertificate = ({
  data,
  t,
}: {
  data: Data;
  t: (key: string) => string;
}) => {
  return (
    <div className="container p-4">
      <h5
        style={{
          fontWeight: "bold",
          color: "#FF6E30",
        }}
      >
        {t("tampered.title")}
      </h5>
      <h4
        style={{
          fontWeight: "bold",
          color: "#F02727",
          paddingTop: "16px",
        }}
      >
        {t("tampered.filestatus")}
      </h4>
      <span style={{ fontWeight: "300", fontSize: "16px", lineHeight: "0.5" }}>
        {t("tampered.filemessage")}
      </span>
      {data.content ? (
        <>
          <h4
            style={{
              fontWeight: "bold",
              color: "#38CB89",
              paddingTop: "16px",
            }}
          >
            {t("tampered.contenttruestatus")}
          </h4>
          <span
            style={{ fontWeight: "300", fontSize: "16px", lineHeight: "0.5" }}
          >
            {t("tampered.contenttruemessage")}
          </span>
          <h6 className={styles.cardTextH4Thin}>
            <span className={styles.cardTextH4}>Credential URL: </span>
            <Link
              className={styles.links}
              href={window.location.host + "/c/" + data.id}
            >
              <a style={{ color: "#0177fb" }}>
                {"https://" + window.location.host + "/c/" + data.id}
              </a>
            </Link>
          </h6>
        </>
      ) : (
        <>
          <h4
            style={{
              fontWeight: "bold",
              color: "#F02727",
              paddingTop: "16px",
            }}
          >
            {t("tampered.contentstatus")}
          </h4>
          <span
            style={{ fontWeight: "300", fontSize: "16px", lineHeight: "0.5" }}
          >
            {t("tampered.contentmessage")}
          </span>
        </>
      )}
    </div>
  );
};

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const host = ctx.req.headers.host;

  const locale = ctx.locale;
  const lang = await serverSideTranslations(
    locale ?? "en",
    ["common", "verify"],
    null,
    ["en"]
  );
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
      await fetch(baseUrl + "whitelabel/details" + "?host=" + host, {
        method: "GET",
        mode: "cors",
      })
    ).json();
    console.log(resp.data);
    if (resp.data) {
      return {
        props: {
          org: resp.data,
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

export default VerifyPage;
