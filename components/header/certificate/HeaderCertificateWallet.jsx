import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../styles/C.module.sass";

const HeaderCertificateWallet = ({ logo, isCustom, isVerify,cta, ctaLink }) => {
  const [navbar, setNavbar] = useState(false);
  const [redirectPath, setRedirectPath] = useState("/");
  useEffect(() => {
    const changeBackground = () => {
      if (window.scrollY >= 90) {
        setNavbar(true);
      } else {
        setNavbar(false);
      }

      let splitedHostname = window.location.host.split(".");
      let domain = splitedHostname.slice(-2).join(".");
      if (isCustom) {
        setRedirectPath(`https://${domain}`);
      } else {
        setRedirectPath(`https://certopus.com`);
      }
    };

    window.addEventListener("scroll", changeBackground);
  }, [isCustom]);

  return (
    <>
      {/* =============================================
				Theme Main Menu
			==============================================  */}
      <div
        className={
          navbar
            ? "theme-main-menu sticky-menu theme-menu-five fixed "
            : "theme-main-menu sticky-menu theme-menu-five"
        }
        style={{
          paddingTop: "0.5rem !important",
          paddingBottom: "0.5rem !important",
        }}
        
      >
        <div className="d-flex align-items-center justify-content-center" 
       
        >
          <div className="logo">
            <Link legacyBehavior href={redirectPath}>
              <img
                style={{ height: "auto", maxHeight: "36px", maxWidth: "160px" }}
                height={40}
                src={logo}
                alt="brand"
              />
            </Link>
          </div>
          {/* End logo */}

          <div style={{ height: navbar ? "70px" : "50px" }}></div>
          <div className="right-widget " style={{right: "25px", display:"flex"}}>
            <button
              className={styles.demoButton} style={{maxWidth:"40ch", textOverflow:"ellipsis",overflow:"hidden",height:"40px", width:"100%",padding:"0px 15px"}}
              onClick={() => {
                
                  window.location.href = ctaLink;
               
              }}
            >
              <span style={{whiteSpace:"nowrap"}}>{cta}</span>
            </button>
          </div>
        </div>
      </div>
      {/* /.theme-main-menu */}
    </>
  );
};

export default HeaderCertificateWallet;
