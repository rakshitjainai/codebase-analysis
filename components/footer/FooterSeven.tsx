import React from "react";
import Link from "next/link";
import FormFooterSignup from "../form/FormFooterSignup";

const FooterSeven = () => {
  return (
    <div className="max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-0 pt-20">
      {/* Logo Section */}
      <div className="flex flex-col items-start space-y-4 md:items-start">
        <div className="mb-10" data-aos-duration="1200">
          <div className="logo">
            <Link legacyBehavior href="/">
              <a>
                <img
                  src="/images/logo/certopus_logo.svg"
                  alt="logo"
                  className="w-36" // Responsive width adjustment
                />
              </a>
            </Link>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className=" font-normal text-base tracking-widest text-custom-black pb-6 space-y-3">
              LINKS
            </h5>

            <ul className="footer-list space-y-3 text-black">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="https://certopus.com/blog"
                  className="hover:underline"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:underline">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="hover:underline">
                  Terms & conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-normal text-base tracking-widest text-custom-black pb-6 space-y-3">
              PRODUCT
            </h5>

            <ul className="footer-list space-y-3 text-black">
              <li>
                <Link href="/badges" className="hover:underline">
                  Badges
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:underline">
                  Verification Portal
                </Link>
              </li>
              <li>
                <Link
                  href="https://certopus.readme.io/reference/getting-started-with-your-api"
                  className="hover:underline"
                >
                  API Docs
                </Link>
              </li>
              <li>
                <Link
                  href="https://help.certopus.com"
                  className="hover:underline"
                >
                  Knowledgebase
                </Link>
              </li>
              <li>
                <Link
                  href="https://ideas.certopus.com/"
                  className="hover:underline"
                >
                  Request a Feature
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recognitions Section */}
      <div className="space-y-6">
        <div className="mb-10">
          <h5 className="font-normal text-base tracking-widest text-custom-black pb-6 space-y-3">
            BACKED BY
          </h5>

          <div className="logo mb-4">
            <a href="https://www.startupindia.gov.in/content/sih/en/profile.Startup.6238a469e4b0e4f8d2745ace.html">
              <img
                className="h-9"
                src="/images/logo/startup-india-hub-logo-vector.svg"
                alt="startupindia"
              />
            </a>
          </div>
          <div className="logo mb-4 flex flex-row items-center gap-4">
            <Link href="https://startupwiseguys.com/portfolio/#certopus">
              <img
                className="h-12"
                src="/images/logo/swg.jpg"
                alt="Startup Wise Guys Logo"
              />
            </Link>
            <Link href="https://iic.pdeu.ac.in">
            <img
              className="h-12"
              src="/images/logo/logo-17.png"
              alt="pdeuiic"
            />
            </Link>
          </div>
          <hr />
        </div>

        <div className="flex gap-4">
          <div className="logo">
            <img
              className="h-24"
              src="https://ik.imagekit.io/certopus/extras/gdpr.svg"
              alt="GDPR Compliant"
            />
          </div>
          <div className="logo">
            <img
              className="h-24"
              src="https://ik.imagekit.io/certopus/extras/ccpa.svg"
              alt="CCPA Compliant"
            />
          </div>
          <div className="logo">
            <img
              className="h-20"
              src="https://ik.imagekit.io/certopus/extras/iso27001.svg"
              alt="ISO 27001 Certified Servers"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSeven;
