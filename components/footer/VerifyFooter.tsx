import Link from "next/link";
import React from "react";
import { useTranslation } from "next-i18next";
import Language from "../language.tsx";
import { TFunction } from "next-i18next";

// Define the type for the data prop
interface VerifyFooterProps {
  data: {
    terms?: string;
    privacy?: string;
    name?: string;
    by?: string;
    facebook?: string;
    twitter?: string;
    linkedIn?: string;
    instagram?: string;
    yt?: string;
  };
  t: TFunction;
}

const VerifyFooter: React.FC<VerifyFooterProps> = ({ data }) => {
  const { t } = useTranslation("common");

  return (
    <div className="w-screen bg-white text-gray-600 py-3 px-4 md:px-16 lg:px-32 flex flex-col sm:flex-row items-center justify-between">
      {/* Left Section */}
      <div className="flex space-x-5 text-sm items-center sm:order-1">
        <Link
          href={data?.terms || "https://certopus.com/terms-conditions"}
          className="text-blue-600 hover:underline"
        >
          {t("terms")}
        </Link>
        <span className="text-gray-400">|</span>
        <Link
          href={data?.privacy || "https://certopus.com/privacy"}
          className="text-blue-600 hover:underline"
        >
          {t("privacy")}
        </Link>
      </div>

      {/* Center Section */}
      <div className="text-sm text-center sm:order-2 mt-3 sm:mt-0">
        {data?.name || data?.by || "DevSquirrel Technologies Pvt. Ltd."}
      </div>

      {/* Right Section */}
      <div className="flex flex-col sm:flex-row sm:order-3 items-center mt-3 sm:mt-0">
        {/* Social Media Icons */}
        <div className="flex space-x-2 mb-3 sm:mb-0">
          {data?.facebook && (
            <a href={data?.facebook} target="_blank" rel="noopener noreferrer">
              <img
                src="/images/icon/facebook-black.svg"
                alt="facebook"
                width={20}
              />
            </a>
          )}
          {data?.twitter && (
            <a href={data.twitter} target="_blank" rel="noopener noreferrer">
              <img
                src="/images/icon/twitter-black.svg"
                alt="twitter"
                width={18}
              />
            </a>
          )}
          {data?.linkedIn && (
            <a href={data.linkedIn} target="_blank" rel="noopener noreferrer">
              <img
                src="/images/icon/linkedin-black.svg"
                alt="linkedin"
                width={20}
              />
            </a>
          )}
          {data?.instagram && (
            <a href={data?.instagram} target="_blank" rel="noopener noreferrer">
              <img
                src="/images/icon/instagram-black.svg"
                alt="instagram"
                width={20}
              />
            </a>
          )}
          {data?.yt && (
            <a href={data?.yt} target="_blank" rel="noopener noreferrer">
              <img
                src="/images/icon/youtube-black.svg"
                alt="youtube"
                width={20}
              />
            </a>
          )}
        </div>

        {/* Language Dropdown */}
        {typeof Language === "function" && <Language />}
      </div>
    </div>
  );
};

export default VerifyFooter;
