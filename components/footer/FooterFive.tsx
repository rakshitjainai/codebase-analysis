import Link from "next/link";
import React from "react";
import styles from "../../styles/C.module.sass";
import { useTranslation } from "next-i18next";
interface FooterProps {
  orglogo: string | null;
}

const Footer: React.FC<FooterProps> = ({ orglogo }) => {
  const { t } = useTranslation("common");
  return orglogo === null ? (
    <div className="border-b border-gray-300 font-sourceSansPro">
      <div className="container px-4 py-4 mx-auto">
        <div className="flex flex-col items-start justify-between lg:flex-row">
          <div className="flex items-center justify-center w-full pt-10 pl-10 pr-8 mb-4 space-x-2 md:justify-start lg:mb-0 lg:w-1/2 pb-7">
            <p className="text-[#73737B] text-base font-medium">POWERED BY</p>
            <Link href="https://certopus.com/">
              <img
                src="/images/logo/certopus_logo.svg"
                alt="Certopus Logo"
                className="h-5"
              />
            </Link>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="flex flex-col items-center justify-between lg:flex-row lg:items-start">
              {/* CENTER: ISSUE CERTIFICATE */}
              <div className="mb-6 text-center lg:text-left lg:mb-0">
                <p className="text-[#73737B] font-semibold text-lg mb-3">
                  ISSUE CERTIFICATE
                </p>
                <ul className="text-[#73737B] space-y-2 text-base leading-relaxed">
                  <li>
                    <Link
                      href="https://cal.com/vraj-certopus/30min"
                      className="hover:underline"
                    >
                      Request a Demo
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://www.youtube.com/watch?v=KqZ7_b9JLf4"
                      className="hover:underline"
                    >
                      How It Works?
                    </Link>
                  </li>
                </ul>
              </div>

              {/* CENTER: CONTACT */}
              <div className="mb-6 text-center lg:text-left lg:mb-0">
                <p className="text-[#73737B] font-semibold text-lg mb-3">
                  CONTACT
                </p>
                <ul className="text-[#73737B] space-y-2 text-base leading-relaxed">
                  <li>
                    <Link
                      href="https://wa.me/918200175689"
                      target="_blank"
                      className="hover:underline"
                    >
                      WhatsApp
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="mailto:support@certopus.com"
                      className="hover:underline"
                    >
                      support@certopus.com
                    </Link>
                  </li>
                </ul>
              </div>

              {/* RIGHT SIDE: Recognised Under */}
              <div className="mb-6 text-center lg:text-left lg:mb-0">
                <p className="text-[#73737B] font-semibold text-lg mb-3">
                  {t("RECOGNISEDUNDER")}
                </p>
                <p className="text-[#f68b1f] font-semibold text-xl">
                  #startupindia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Footer;
