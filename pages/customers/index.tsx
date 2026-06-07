import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import FooterSeven from "../../components/footer/FooterSeven";
import CopyRightFive from "../../components/footer/CopyRightFive";
import { Playfair_Display } from "next/font/google";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import dynamic from "next/dynamic";
import Testimonials from "@/components/home/Testimonials";
import TryFree from "@/components/badgesLanding/TryFree";

const Intercom = dynamic(() => import("../../elements/intercom"), {
  ssr: false,
});

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

const CustomerSuccessStories: React.FC = () => {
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

  const customers = [
    {
      name: "Young Professionals",
      logo: "/images/landing/yp.svg",
      description:
        "UK's leading student network for apprenticeships and work experience",
      stats: [
        { label: "Credentials Issued", value: "29.9K" },
        { label: "LinkedIn mentions", value: "18.8K" },
        { label: "Web Traffic", value: "107.3K" },
      ],
      color: "#2598FE",
      slug: "youngprofessionals",
      image:
        "https://ik.imagekit.io/certotest/young_professionals_case_study_thumbnail_JVpWYAZZD.jpg",
    },
    {
      name: "Qualistery",
      logo: "/images/landing/qualistery.svg",
      description: "Leading provider of GMP webinars for pharma professionals",
      stats: [
        { label: "Credentials Issued", value: "8.7K" },
        { label: "LinkedIn mentions", value: "4.2K" },
        { label: "Web Traffic", value: "21.6K" },
      ],
      color: "#57CC99",
      slug: "qualistery",
      image:
        "https://ik.imagekit.io/yfetaruyc/certopus-qualistery-case-study.png",
    },
    {
      name: "TeenEagle",
      logo: "/images/stories/teeneagle.svg",
      description:
        "Global English language skills competition serving students worldwide",
      stats: [
        { label: "Credentials Issued", value: "12.7K" },
        { label: "LinkedIn mentions", value: "5.8K" },
        { label: "Web Traffic", value: "31.1K" },
      ],
      color: "#00ABCD",
      slug: "teeneagle",
      image: "https://ik.imagekit.io/yfetaruyc/teeneagle.jpg",
    },
    {
      name: "GITAM University",
      logo: "/images/stories/gitam.svg",
      description:
        "Premier Indian university with campuses in Visakhapatnam, Hyderabad, and Bengaluru",
      stats: [
        { label: "Credentials Issued", value: "4.2K" },
        { label: "LinkedIn mentions", value: "1.3K" },
        { label: "Web Traffic", value: "12.03K" },
      ],
      color: "#00685C",
      slug: "gitam",
      image: "https://ik.imagekit.io/yfetaruyc/gitam-university.jpg",
    },
  ];

  return (
    <>
      <Head>
        <title>Customer Success Stories | Certopus</title>
        <meta
          name="description"
          content="Learn how organizations are using Certopus digital credentials platform to build their brand, increase engagement, and drive results."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/customers" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Customer Success Stories | Certopus"
        />
        <meta
          property="og:description"
          content="Learn how organizations are using Certopus digital credentials platform to build their brand, increase engagement, and drive results."
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/yfetaruyc/customers-meta.jpg"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:creator" content="@certopus" />
      </Head>

      {showIntercom && <Intercom />}

      <div className="main-page-wrapper font-source-sans-pro">
        <HeaderLanding />

        <div className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1
                className={`${playfairDisplay.className} text-4xl md:text-5xl font-bold mb-4`}
              >
                Customer Success Stories
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover how organizations around the world are using Certopus
                to transform their credentialing process and drive remarkable
                results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {customers.map((customer) => (
                <Link
                  href={`/customers/${customer.slug}`}
                  key={customer.slug}
                  className="block"
                >
                  <div
                    className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:transform hover:scale-[1.02]"
                    style={{ borderTop: `4px solid ${customer.color}` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={customer.image}
                        alt={`${customer.name} case study`}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <h2 className="text-xl font-bold">{customer.name}</h2>
                      </div>

                      <p className="text-gray-600 mb-6 h-16 line-clamp-3">
                        {customer.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 mb-4 border-t pt-4">
                        {customer.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="text-lg font-bold text-gray-900">
                              {stat.value}
                            </div>
                            <div className="text-xs text-gray-500">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="text-center mt-4">
                        <span
                          className="inline-flex items-center text-sm font-medium text-blue-600"
                          style={{ color: customer.color }}
                        >
                          Read case study
                          <svg
                            className="w-4 h-4 ml-1"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 space-y-12">
          {/* Testimonial Section */}
          <Testimonials />

          <TryFree />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FooterSeven />
          <CopyRightFive />
        </div>
      </div>
    </>
  );
};

export default CustomerSuccessStories;

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["home"])),
    },
  };
}
