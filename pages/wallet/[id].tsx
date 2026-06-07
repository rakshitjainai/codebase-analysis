import Head from "next/head";
import HeaderCertificateWallet from "../../components/header/certificate/HeaderCertificateWallet";
// import styles from "../../styles/wallet.module.sass";
import styles from "../../styles/wallet.module.sass";
import verify from "../../styles/Verify.module.sass";
import React from "react";
import Footer from "../../components/footer/FooterFive.tsx";
import ProfileCustom from "../../components/wallet/ProfileCustom";
import ProfileText from "../../components/wallet/ProfileText";
import Certificate from "../../components/wallet/Certificate";
import CertifiedBy from "../../components/wallet/CertifiedBy";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import VerifyFooter from "../../components/footer/VerifyFooter";
import crypto from "crypto";
import { GetServerSideProps } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const bucketUrl = process.env.NEXT_PUBLIC_BUCKET;

interface Certificate {
  id: string;
  by: string;
  on: string | Date;
  logo: string;
  orgName: string;
}

interface Organization {
  id: string;
  name: string;
  logo: string;
  favicon: string;
  ctaText: string;
  ctaLink: string;
}

interface WalletData {
  certificates: Certificate[];
  details?: {
    id: string;
    bio: string;
    logo?: string;
  };
  logo?: string;
  walletId?: string;
  domain?: string;
  domainValid?: boolean;
  locale?: string;
  message?: string;
}

interface Props {
  data: WalletData;
  org?: Organization;
  isCustom: boolean;
  resp?: Record<string, any>;
  id: string;
}

export default function Trial({ data, org, isCustom, resp }: Props) {
  let mapped = isCustom
    ? data.certificates
        .filter((certi) => certi.by === org?.id)
        .map((obj) => {
          return { ...obj, on: new Date(obj.on) };
        })
    : data.certificates.map((obj) => {
        return { ...obj, on: new Date(obj.on) };
      });

  let sorted = mapped.sort((objA, objB) => Number(objB.on) - Number(objA.on));

  const uniqueCerti = sorted.map((certi) => {
    return <Certificate certiDetails={certi} key={certi.id} />;
  });

  const orgName: string[] = [];
  data.certificates.forEach((certi) => {
    orgName.push(certi.logo);
  });

  const counter: Record<string, number> = {};
  for (const element of orgName.flat()) {
    if (counter[element]) {
      counter[element] += 1;
    } else {
      counter[element] = 1;
    }
  }

  const topThree: string[] = [];
  let max = 0;
  let maxKey = "";

  for (let i = 0; i <= 2; i++) {
    max = 0;
    for (const value in counter) {
      if (counter[value] > max) {
        max = counter[value];
        maxKey = value;
      }
    }
    if (maxKey !== "") {
      topThree.push(maxKey);
    }
    counter[maxKey] = -1;
  }

  const uniqueTopThree = topThree.filter(
    (item, index) => topThree.indexOf(item) === index
  );
  uniqueTopThree.reverse();

  const certifiedLogo =
    isCustom && org
      ? data.certificates?.filter((certi) => certi.orgName === org.name)
          .length > 0
        ? [<CertifiedBy logos={org.logo} key={org.id} />]
        : ""
      : uniqueTopThree.map((item) => {
          return <CertifiedBy logos={item} key={item} />;
        });

  return (
    <div className="pt-[60px]">
      <Head>
        <link
          rel="shortcut icon"
          href={isCustom && org ? org.favicon : "/public/favicon.ico"}
        />
        <title>
          {isCustom && org ? org.name : "Certopus Wallet"} | {data.walletId}
        </title>
      </Head>

      <div className="absolute z-[10000]">
        <HeaderCertificateWallet
          isVerify="true"
          isCustom={isCustom}
          logo={isCustom && org ? org.logo : "/images/logo/certopus_logo.svg"}
          cta={isCustom && org && org.ctaText !== "" ? org.ctaText : "Sign Up"}
          ctaLink={
            isCustom && org ? org.ctaLink : "https://wallet.certopus.com/"
          }
        />
      </div>

      <ProfileCustom data={data} />
      <ProfileText data={data} org={org} isCustom={isCustom} />

      <div
        className={styles.CertifiedBy}
        style={{
          display:
            certifiedLogo &&
            Array.isArray(certifiedLogo) &&
            certifiedLogo.length === 0
              ? "none"
              : "flex",
          flexDirection: "row-reverse",
          marginTop: !data.details || data.details.bio === "" ? "-4%" : "-6%",
        }}
      >
        <div
          className={styles.C}
          style={{
            fontSize: "16px",
            textAlign: "right",
            marginRight: "2%",
            color: "#6B7277",
            fontFamily: "source sans pro",
            fontWeight: "600",
            position: "relative",
          }}
        >
          Certified By
        </div>
        <div
          className={styles.Logo}
          style={{
            display: "flex",
            flexDirection: "row",
            marginTop: "-2.5%",
            position: "absolute",     
            alignItems: "flex-end",
          }}
        >
          {certifiedLogo}
        </div>
      </div>

      <div
        className={styles.Certis}
        style={{
          display: "flex",
          flexWrap: "wrap",
          marginTop: !data.details || data.details.bio === "" ? "2%" : "4%",
        }}
      >
        {uniqueCerti}
      </div>

      {uniqueCerti.length == 0 ? (
        <div className="flex flex-col items-center justify-center">
          <img
            src="https://ik.imagekit.io/certopus/extras/Tit5NJjQ7dPwswC3vDapu-transformed__1_.webp"
            alt="no certificate found"
            className="w-[300px]"
          />
          <h6 className="font-bold">No Certificate Found</h6>
        </div>
      ) : (
        <></>
      )}
      <footer
        className={verify.footer}
        style={{ position: "relative", marginTop: "50px" }}
      >
        {/* <Footer orglogo={isCustom ? data.logo ?? null : null} /> */}

        <div className="lg-container">
          {/* <div className="container py-4 footer"> */}
          <VerifyFooter data={org || {}} t={(key: string) => key} />
          {/* </div> */}
        </div>
      </footer>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = ctx.params?.id as string;
  const cleanId = id.split("#").join("").toLowerCase().trim();

  if (cleanId.includes("@") || cleanId.includes(".")) {
    const md5 = crypto.createHash("md5");
    md5.update(cleanId);
    const hash = md5.digest("hex");
    return {
      redirect: {
        permanent: false,
        destination: `/wallet/${hash}`,
      },
    };
  }

  const host = ctx.req.headers.host;

  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);

  let data: WalletData = {
    certificates: [],
  };

  try {
    data = await (
      await fetch(baseUrl + "wallet/" + cleanId, {
        method: "GET",
        mode: "cors",
      })
    ).json();
  } catch (error) {
    console.log("wallet_error", error);
    data = {
      certificates: [],
      message: "failed",
    };
  }

  if (host?.includes("certopus") || host?.includes("localhost")) {
    return {
      props: {
        data,
        id: cleanId,
        isCustom: false,
        ...lang,
      },
    };
  }
  // if (host.includes("localhost")) {
  //   return {
  //     props: {
  //       data,
  //       id,
  //       isCustom: false,
  //       ...lang,
  //     },
  //   };
  // }
  var resp = {};
  try {
    const resp = await (
      await fetch(baseUrl + "whitelabel/details" + "?host=" + host, {
        method: "GET",
        mode: "cors",
      })
    ).json();
    // console.log(resp.data);
    if (resp.data) {
      return {
        props: {
          data,
          id: cleanId,
          org: resp.data,
          isCustom: true,
          ...lang,
        },
      };
    }
  } catch (err) {
    console.log("[error]", err);
    // return {
    //   props: {
    //     data,
    //     id,
    //     isCustom: false,
    //     ...lang,
    //   },
    // };
  }

  // let walletLink =
  //   bucket === "https://certopus.s3.ap-south-1.amazonaws.com/"
  //     ? `https://app.certopus.com/wallet/${data.walletId || ""}`
  //     : `https://certopus.codemagic.app/wallet/${data.walletId || ""}`;

  // redirect user to their customdomain if added
  // if (
  //   // host === "localhost:3000" ||
  //   (host.includes(".vercel.app") || host === "certopus.com") &&
  //   data.domain !== host &&
  //   data.message != "failed" &&
  //   data.domain !== undefined &&
  //   data.domainValid
  // ) {
  //   let locale = data?.locale || "en";
  //   console.log("redirectin to " + `https://${data.domain}/${locale}/c/${id}`);
  //   return {
  //     redirect: {
  //       permanent: false,
  //       destination: `https://${data.domain}/${locale}/c/${id}`,
  //     },
  //   };
  // }

  return {
    props: {
      data,
      id: cleanId,
      isCustom: false,
      ...lang,
    },
  };
};
