import Head from "next/head";
import { useEffect, useState } from "react";
import styles from "../styles/loading.module.css";

const bucketUrl = process.env.NEXT_PUBLIC_BUCKET;

export default function LoadingPage({ data, id, isCustom }) {
  const baseColor = "#" + (data?.color?.substring(2) || "ff6e30");
  const loadingLines = [
    "Pushing pixels...",
    "Still faster than Windows update...",
    "Please wait while the minions do their work...",
    "Locating the required gigapixels to render...",
    "Shovelling coal into the server...",
  ];
  const [rnd, setRnd] = useState(0);
  useEffect(() => {
    setRnd(Math.floor(Math.random() * loadingLines.length));
  }, []);

  return (
    <>
      <Head>
        <title>{data.to + (isCustom ? ` | ${data.by}` : " | Certopus")}</title>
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
              ? bucketUrl + "badges/" + id + ".png"
              : bucketUrl + "images/" + id + ".jpeg"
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
          content={`${data.to} has received a verifiable certificate from ${data.by}, powered by Certopus`}
        />
        <meta
          name="twitter:image"
          content={
            data.walletId === "" || data.walletId === undefined
              ? "https://ik.imagekit.io/certotest/preview-none_GNTWtcvEo.png"
              : data.primary === 1
              ? bucketUrl + "badges/" + id + ".png"
              : bucketUrl + "images/" + id + ".jpeg"
          }
        />
        <meta name="twitter:image:alt" content="Certopus logo" />

        <meta name="googlebot" content="all" />
        <meta name="bingbot" content="all" />
        <meta name="robots" content="all" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.3.122/pdf.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.3.122/pdf.worker.min.js"></script>
      </Head>
      <div className={styles.face}>
        <div className={styles.container}>
          <img
            className="d-inline"
            src={
              data?.logo ||
              "https://ik.imagekit.io/certotest/certopus_logo_Ffu965bQ1.png?ik-sdk-version=javascript-1.4.3&updatedAt=1648105293699"
            }
            height="72px"
            alt="Logo"
          />
          <span
            className={styles.loading}
            style={{ backgroundColor: baseColor }}
          ></span>
          <div className={styles.caption}>
            <h2>{loadingLines[rnd]}</h2>
            <ul>
              <li>O</li>
              <li>N</li>
              <li>T</li>
              <li>H</li>
              <li>E</li>
              <li>W</li>
              <li>A</li>
              <li>Y</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
