import React, { useEffect, useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import type { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

import HeaderLanding from "@/components/header/landing/HeaderLanding";
import FooterSeven from "@/components/footer/FooterSeven";
import CopyRightFive from "@/components/footer/CopyRightFive";

import HeroBannerUseCase from "@/components/hero-banner/HeroBannerUseCase";
import UseCaseAccordionApplications from "@/components/use-cases/UseCaseAccordionApplications";
import Testimonials from "@/components/home/Testimonials";

import UseCaseFAQ from "@/components/use-cases/UseCaseFAQ";
import UseCaseCTA from "@/components/use-cases/UseCaseCTA";
import UseCaseConsolidated from "@/components/use-cases/UseCaseConsolidated";

import {
  getAllUseCaseSlugs,
  getUseCaseBySlug,
  type UseCase,
} from "@/lib/use-case-data";

const Intercom = dynamic(() => import("@/elements/intercom"), { ssr: false });

interface UseCasePageProps {
  useCase: UseCase;
}

export default function UseCasePage({ useCase }: UseCasePageProps) {
  const [showIntercom, setShowIntercom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5 && !showIntercom) {
        setShowIntercom(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showIntercom]);

  return (
    <div className="main-page-wrapper font-source-sans-pro bg-white overflow-clip !pt-0">
      <Head>
        <title>{useCase.metaTitle}</title>
        <meta name="description" content={useCase.metaDescription} />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://certopus.com/use-cases/${useCase.slug}`}
        />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content={useCase.metaTitle} />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certopus/extras/ae6dc049-85a0-4a5e-949e-919ad17cdae5.webp"
        />
        <meta property="og:description" content={useCase.metaDescription} />
      </Head>

      {showIntercom && <Intercom />}

      <HeaderLanding />

      {/* 1. Hero matching Home Page */}
      <HeroBannerUseCase
        headline={
          <>
            {useCase.heroHeadline.split(/\*(.*?)\*/).map((part, i) =>
              i % 2 === 1 ? (
                <span key={i} className="text-[#FF6E30] font-normal italic">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </>
        }
        subheadline={useCase.heroSubheadline}
      />


      {/* 2. Applications using Deel-inspired Accordion Layout */}
      <UseCaseAccordionApplications applications={useCase.applications} applicationsHeading={useCase.applicationsHeading} />

      {/* 3. Consolidated Full Platform Experience */}
      <UseCaseConsolidated useCase={useCase} />


      {/* 7. Testimonials (Exact component from Home Page) */}
      {useCase.testimonials && useCase.testimonials.length > 0 && (
        <section className="py-10 bg-white">
          <div className="container text-center mb-2">
            <h3 className="font-playfair text-3xl md:text-4xl lg:text-[42px] font-semibold text-[#011E53]">
              What our <span>Customers</span> say
            </h3>
          </div>
          <Testimonials />
        </section>
      )}

      {/* 8. FAQ */}
      <UseCaseFAQ faqs={useCase.faqs} industry={useCase.industry} />

      {/* 9. Final CTA */}
      <UseCaseCTA
        heading={useCase.ctaHeading}
        description={useCase.ctaDescription}
      />

      <footer className="mx-auto mt-10 max-w-7xl px-6">
        <FooterSeven />
        <CopyRightFive />
      </footer>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllUseCaseSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const slug = params?.slug as string;
  const useCase = getUseCaseBySlug(slug);

  if (!useCase) {
    return { notFound: true };
  }

  return {
    props: { 
      useCase,
      ...(await serverSideTranslations(locale ?? "en", ["home", "common"])),
    },
  };
};
