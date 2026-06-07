import "../assets/main.scss";
import reportWebVitals from "../reportWebVitals";
import { useEffect, useState } from "react";
import "../styles/globals.css";
import Head from "next/head";
import AOS from "aos";
import "aos/dist/aos.css";
import Script from "next/script";
import Layout from "../components/layout";
import { getCookie } from 'cookies-next';
import { appWithTranslation } from 'next-i18next';
import { fontVariables } from "../lib/fonts";

function MyApp({ Component, pageProps }) {
  const consent = getCookie('localConsent');
  useEffect(() => {
    AOS.init({
      duration: 1200,
    });
  }, []);

  return (
    <>
      <Script
        id="gtag"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'analytics_storage': 'denied'
            });

            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-TZXS87H');`,
        }}
      />

      {consent === true && (
        <Script
          id="consupd"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            gtag('consent', 'update', {
              'ad_storage': 'granted',
              'analytics_storage': 'granted'
            });
          `,
          }}
        />
      )}
      <div className={fontVariables}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  );
}
reportWebVitals();
export default appWithTranslation(MyApp);
