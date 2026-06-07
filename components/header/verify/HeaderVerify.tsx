import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../styles/Verify.module.sass";

// Define the prop types
interface HeaderVerifyProps {
  logo: string;
  isCustom?: boolean;
  ctaText?: React.ReactNode;
  ctaLink?: string;
  website?: string;
  isVerify: boolean;
  onCtaClick?: () => void;
}

const HeaderVerify: React.FC<HeaderVerifyProps> = ({
  logo,
  isCustom = false,
  ctaText,
  ctaLink,
  website,
  onCtaClick,
}) => {
  const [redirectPath, setRedirectPath] = useState<string>("/");

  useEffect(() => {
    if (website) {
      setRedirectPath(website);
      return;
    }
    const splitedHostname = window.location.host.split(".");
    const domain = splitedHostname.slice(-2).join(".");
    if (isCustom) {
      setRedirectPath(`https://${domain}`);
    } else {
      setRedirectPath("https://certopus.com");
    }
  }, [isCustom, website]);

  return (
    <>
      {/* =============================================
				Theme Main Menu
			==============================================  */}
      <div
        className="theme-main-menu sticky-menu theme-menu-five"
        style={{ boxShadow: "0px -5px 15px rgb(0 0 0 / 10%)" }}
      >
        <div className="d-flex align-items-center justify-content-center">
          <div className="logo">
            <Link legacyBehavior href={redirectPath}>
              <a>
                <img
                  style={{ height: "auto", maxHeight: "36px", maxWidth: "100px" }}
                  
                  src={logo}
                  alt="brand"
                />
              </a>
            </Link>
          </div>
          {/* ADD CTA Here */}

          {ctaText && (
            <div
              className={
                "right-widget " +
                (ctaText === "Verify" ? "" : styles.mobileHide)
              }
              style={{ whiteSpace: "nowrap", right: "25px" }}
            >
              <button
                className={styles.demoButton}
                onClick={() => {
                  if (onCtaClick) {
                    onCtaClick();
                  } else {
                    window.open(ctaLink);
                  }
                }}
                style={{ padding: "3px 16px" }}
              >
                <span>{ctaText}</span>
              </button>
            </div>
          )}
        </div>
      </div>
      {/* /.theme-main-menu */}
    </>
  );
};

export default HeaderVerify;
