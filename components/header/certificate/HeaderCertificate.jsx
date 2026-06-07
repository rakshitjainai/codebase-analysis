import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../../styles/C.module.sass";

const HeaderCertificate = ({ logo, isCustom, isVerify }) => {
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
            : "theme-main-menu sticky-menu theme-menu-five py-2"
        }
        
      >
        <div className="d-flex align-items-center justify-content-center" 
       
        >
          <div className="logo">
            <Link legacyBehavior href={redirectPath}>
              <img
                style={{ height: "auto", maxHeight: "40px" }}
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
              className={styles.demoButton} style={{height:"50px"}}
              onClick={() => {
                if (isVerify) {
                  window.location.href = `https://app.certopus.com`;
                } else {
                  window.location.href = "/verify";
                }
              }}
            >
              <span style={{position: "absolute",
                marginTop: "-28px",
                marginLeft: "-25px"

              }}>{isVerify ? "Sign Up" : "Verify"}</span>
            </button>
          </div>
        </div>
      </div>
      {/* /.theme-main-menu */}
    </>
  );
};

export default HeaderCertificate;
