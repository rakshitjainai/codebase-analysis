import Head from "next/head";
import HeaderCertificateWallet from "../../components/header/certificate/HeaderCertificateWallet";
import verify from "../../styles/Verify.module.sass";
import Footer from "../../components/footer/FooterFive";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import VerifyFooter from "../../components/footer/VerifyFooter";
import PathwaysLayout from "../../components/pathways/layout";
import NotFound from "../404";
import NotFoundDomain from "../404domain";
import { useTranslation } from "next-i18next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// Define types for the props
interface PathwaysProps {
  data: {
    pathway: any[]; // Replace 'any' with a more specific type if available
    org: {
      favicon: string;
      name: string;
      logo: string;
      ctaText: string;
      ctaLink: string;
      domain: string;
    };
  };
  isCustom: boolean;
}

export default function Pathways({ data, isCustom }: PathwaysProps) {
  const pathwayList = data.pathway || [];
  const org = data.org;
  const { t } = useTranslation();

  if (!org) {
    return isCustom ? (
      <NotFoundDomain message={undefined} />
    ) : (
      <NotFound message={undefined} subtitle={undefined} />
    );
  }
  return (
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
          isCustom={undefined}
        />
      </div>
      <PathwaysLayout
        data={pathwayList}
        org={org}
        recipient={null}
        isGenerating={false}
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
  );
}

export const getServerSideProps = async (ctx: {
  params: { id: string };
  req: { headers: { host: any } };
  locale: any;
}) => {
  const id = ctx.params.id.split("#").join("");
  const host = ctx.req.headers.host;

  const locale = ctx.locale;
  const lang = await serverSideTranslations(locale ?? "en", ["common"], null, [
    "en",
  ]);

  let data: { data?: any; message: string; subtitle?: string } = {
    message: "",
    subtitle: "",
  };
  try {
    data = await (
      await fetch(
        baseUrl + "whitelabel/pathway" + "?host=" + host + "&eventId=" + id,
        {
          method: "GET",
          mode: "cors",
        }
      )
    ).json();
  } catch (error) {
    console.log("pathways_error", error);
    data = {
      message: "failed",
    };
  }
  console.log(JSON.stringify(data));

  if (data.data) {
    return {
      props: {
        data: data.data,
        id,
        isCustom: data.data.org.domain === host,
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
