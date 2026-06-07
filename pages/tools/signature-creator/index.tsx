import HeaderLanding from "../../../components/header/landing/HeaderLanding";
import { SignatureGenerator } from "@/components/signatureCreator/signature-generator";
import Hero from "@/components/signatureCreator/heroSection";
import CertopusIntro from "@/components/signatureCreator/certopusintro";
import SignatureTraits from "@/components/signatureCreator/signatureTraits";
import KeyFeatures from "@/components/signatureCreator/keyFeatures";
import WhyChooseDigitalSignature from "@/components/signatureCreator/WhyChooseDigitalSignature";
import FAQ from "@/components/signatureCreator/FAQ";
import FooterSeven from "@/components/footer/FooterSeven";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Digital Signature Creator | Certopus</title>
        <meta
          name="description"
          content="Create your digital signature effortlessly with Certopus. Choose from 16 elegant fonts, customize colors, and download your signature instantly."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://certopus.com/tools/signature-creator"
        />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Digital Signature Creator | Certopus"
        />
        <meta
          property="keywords"
          content="digital signature creator, online signature maker, create signature, signature fonts, Certopus, custom signature generator, professional signature, free signature tool"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/yfetaruyc/Screenshot%202025-01-10%20at%207.58.18%E2%80%AFPM_28QJ6ikRW.png"
        />
        <meta
          property="og:description"
          content="Design professional digital signatures with Certopus. Select fonts, customize colors, and download your unique signature in seconds."
        />
        <meta
          property="og:site_name"
          content="Certopus | Simplify Your Workflow"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/yfetaruyc/Screenshot%202025-01-10%20at%207.58.18%E2%80%AFPM_28QJ6ikRW.png"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Digital Signature Creator | Certopus"
        />
        <meta
          property="twitter:description"
          content="Create your digital signature effortlessly with Certopus. Choose from 16 elegant fonts, customize colors, and download your signature instantly."
        />
        <link
          rel="canonical"
          href="https://certopus.com/tools/signature-creator"
        />
      </Head>
      <HeaderLanding showLoginButton={false} />
      <main className="container mx-auto px-4 mt-32 min-h-screen">
        {/* Introduction Section */}
        <section className="text-center max-w-6xl mx-auto space-y-8">
          <Hero />
        </section>

        {/* Main Content */}
        <section id="signature-generator">
          <SignatureGenerator />
        </section>
      </main>

      <div>
        {/* Intro Section */}
        <CertopusIntro />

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

        {/* Signature Traits Section */}
        <SignatureTraits />
        <div className="w-full bg-[#EBF8FF]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 180"
            className="w-full"
          >
            <path
              fill="#072056"
              fillOpacity="1"
              d="M0,160C120,120,240,140,360,130C480,120,600,100,720,110C840,120,960,140,1080,130C1200,120,1320,160,1440,170L1440,0L0,0Z"
            ></path>
          </svg>
        </div>
        <KeyFeatures />
      </div>
      <WhyChooseDigitalSignature />
      <FAQ />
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
  // Explicitly typed locale
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
      // Will be passed to the page component as props
    },
  };
}
