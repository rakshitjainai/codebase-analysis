import Head from "next/head";
import HeaderCertificateWallet from "../../components/header/certificate/HeaderCertificateWallet";
import verify from "../../styles/Verify.module.sass";
import Footer from "../../components/footer/FooterFive";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import VerifyFooter from "../../components/footer/VerifyFooter";
import PathwaysLayout from "../../components/pathways/layout";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";
import { GetServerSidePropsContext } from "next";
import { useTranslation } from "react-i18next";

// Define types for the props
interface PathwaysProps {
  data: {
    data: any[]; // Adjust the type as necessary
    isGenerating: boolean;
    recipient: any; // Adjust the type as necessary
    org: {
      favicon: string;
      name: string;
      logo: string;
      ctaText: string;
      ctaLink: string;
      domain: string;
    };
  };
  org: any; // Adjust the type as necessary
  isCustom: boolean;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export default function Pathways({ data, org, isCustom }: PathwaysProps) {
  const { t } = useTranslation();
  const pathwayList = data.data || [];
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  useEffect(() => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }, []);
  return (
    <>
      {data.isGenerating && (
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

      <div className="main-page-wrapper" style={{ paddingTop: "60px" }}>
        <Head>
          <link
            rel="shortcut icon"
            href={isCustom ? org.favicon : "/public/favicon.ico"}
          />
          <title>{org.name} Pathways</title>
        </Head>
        <div style={{ zIndex: "10000", position: "absolute" }}>
          <HeaderCertificateWallet
            isVerify="true"
            logo={isCustom ? org.logo : "/images/logo/certopus_logo.svg"}
            cta={isCustom && org.ctaText !== "" ? org.ctaText : "Sign Up"}
            ctaLink={isCustom ? org.ctaLink : "https://wallet.certopus.com/"}
            isCustom={isCustom}
          />
        </div>
        <PathwaysLayout
          data={pathwayList}
          org={org}
          recipient={data.recipient}
          isGenerating={data.isGenerating}
        />
        <footer
          className={verify.footer}
          style={{ position: "relative", marginTop: "50px" }}
        >
          <Footer orglogo={isCustom ? org.logo : null} />

          <div className="lg-container">
            <div className={"footer"}>
              <VerifyFooter data={org} t={t} />
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const { params } = ctx;

  if (!params || !params.id) {
    return {
      notFound: true, // Return a 404 page if id is not present
    };
  }

  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const cleanedId = id.split("#").join("");
  const host = ctx.req.headers.host;

  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);

  let data: { org?: any; [key: string]: any } = {}; // Define the type for data

  try {
    data = await (
      await fetch(baseUrl + "certificates/pathways/" + id, {
        method: "GET",
        mode: "cors",
      })
    ).json();
  } catch (error) {
    console.log("pathways_error", error);
    data = {
      message: "failed",
    };
  }
  console.log(JSON.stringify(data));

  if (data.org) {
    return {
      props: {
        data,
        id,
        org: data.org,
        isCustom: data.org.domain === host,
        ...lang,
      },
    };
  }

  return {
    props: {
      data,
      id,
      isCustom: false,
      ...lang,
    },
  };
};
