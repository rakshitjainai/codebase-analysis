import { SignatureRemover } from "@/components/backgroundRemover/signature-remover";
import Hero from "@/components/backgroundRemover/heroSection";
import CertopusIntro from "@/components/signatureCreator/certopusintro";
import FooterSeven from "@/components/footer/FooterSeven.tsx";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import HeaderLanding from "../../../components/header/landing/HeaderLanding";
import KeyFeatures from "@/components/backgroundRemover/keyFeatures";
import WhyTransparentSignaturesMatter from "@/components/backgroundRemover/WhyTransparentSignaturesMatter";
import FAQ from "@/components/backgroundRemover/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Signature Background Remover | Certopus</title>
        <meta
          name="description"
          content="Remove backgrounds from your signatures instantly with Certopus. Create professional, transparent signature images for documents and certificates. Fast, secure, and free!"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://certopus.com/tools/background-remover"
        />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Signature Background Remover | Certopus"
        />
        <meta
          property="keywords"
          content="signature background remover, remove signature background, transparent signature, online signature remover, signature PNG"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/tools-preview.webp?updatedAt=1676895856803"
        />
        <meta
          property="og:description"
          content="Remove backgrounds from your signatures instantly. Create transparent, professional signature images for your needs."
        />
        <meta
          property="og:site_name"
          content="Certopus | Simplify Your Workflow"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://yourwebsite.com/twitter-image.png"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Signature Background Remover | Certopus"
        />
        <meta
          property="twitter:description"
          content="Remove backgrounds from your signatures instantly with Certopus. Create professional, transparent signature images for documents and certificates."
        />
        <link
          rel="canonical"
          href="https://certopus.com/tools/background-remover"
        />
      </Head>

      <HeaderLanding showLoginButton={false} />

      <main className="container mx-auto px-4 mt-32 min-h-screen">
        {/* Introduction Section */}
        <section className="text-center max-w-6xl mx-auto space-y-8">
          <Hero />
        </section>

        {/* Main Content */}
        <section id="signature-remover">
          <SignatureRemover />
        </section>
      </main>

      <div>
        {/* Intro Section */}
        <section className="mt-8">
          <CertopusIntro />
        </section>

        <div className="w-full bg-[#EBF8FF]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 100"
            className="w-full"
          >
            <path
              fill="#072056"
              fillOpacity="1"
              d="M0,80C120,40,240,70,360,85C480,100,600,100,720,85C840,70,960,50,1080,60C1200,70,1320,90,1440,100L1440,160L0,160Z"
            ></path>
          </svg>
        </div>
        <KeyFeatures />
        <div className="w-full bg-[#EBF8FF]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 150"
            className="w-full"
          >
            <path
              fill="#072056"
              fillOpacity="1"
              d="M0,140C120,100,240,120,360,110C480,100,600,90,720,100C840,110,960,120,1080,110C1200,100,1320,140,1440,150L1440,0L0,0Z"
            ></path>
          </svg>
        </div>
        <WhyTransparentSignaturesMatter />
        <FAQ />
      </div>
      <div
        className="max-w-7xl mx-auto px-6 aos-init aos-animate pt-3 pb-7"
        data-aos="fade-up"
      >
        <FooterSeven />
      </div>
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
    },
  };
}
