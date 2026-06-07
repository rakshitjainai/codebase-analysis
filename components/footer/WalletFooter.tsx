import Link from "next/link";
import React from "react";
import styles from "../../styles/C.module.sass";

const WalletFooter: React.FC = () => {
  return (
    <>
      <p className="text-center">POWERED BY</p>
      <div className="logo text-center">
        <a href="index.html">
          <img src="/images/logo/certopus_logo.svg" alt="logo" />
        </a>
      </div>
      <div className="flex justify-center items-start flex-wrap">
        <div className={`${styles.mobileCenter} w-full lg:w-1/3`}>
          <p className="copyright">ISSUE CERTIFICATE</p>
          <ul className="flex flex-col justify-start footer-nav">
            <li>
              <Link legacyBehavior href="https://cal.com/vraj-certopus/30min">Request a Demo</Link>
            </li>
            <li>
              <Link legacyBehavior href="/">
                How it Works?
              </Link>
            </li>
          </ul>
        </div>
        {/* End .col */}

        <div className={`${styles.mobileCenter} w-full lg:w-1/3`}>
          <p className="copyright">CONTACT</p>
          <ul className="flex flex-col justify-start footer-nav">
            <li>
              <Link legacyBehavior href="https://wa.me/919558817787">
                <a className="hover-on" target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Link>
            </li>
            <li>
              <Link legacyBehavior href="mailto:support@certopus.com">
                support@certopus.com
              </Link>
            </li>
          </ul>
        </div>
        {/* End .col */}

        <div className={`${styles.mobileCenter} w-full lg:w-1/3`}>
          <p className="copyright">RECOGNISED UNDER</p>

          <div className="logo">
            <img
              className={styles.startupLogo}
              src="/images/logo/startup-india-hub-logo-vector.svg"
              alt="brand"
            />
          </div>
        </div>

        {/* <div className="w-full lg:w-1/3">
          <div className="title">We’r always happy to help.</div>
          <div className="text-center">
            <a href="mailto:ib-themes21@gmail.com" className="email">
              ask@jdeski.com
            </a>
          </div>
        </div> */}
        {/* End .col */}
      </div>
    </>
  );
};

export default WalletFooter;
