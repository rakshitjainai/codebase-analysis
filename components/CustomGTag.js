import { hasCookie } from "cookies-next";
import Script from "next/script";
import { useState, useEffect } from "react";

export function CustomGTag({isCustom, org}) {
  const [consent, setConsent] = useState(true);

  useEffect(() => {
    setConsent(hasCookie("localConsent"));
  });
  if (!isCustom || !org.gtag) return null;
  return (
    <>
      <Script
        id="customGTag"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.customDataLayer = window.customDataLayer || [];
            function gtag(){customDataLayer.push(arguments);}

            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'analytics_storage': 'denied'
            });

            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='customDataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','customDataLayer','${org.gtag}');`,
        }}
      />

      {consent && (
        <Script
          id="customConsupd"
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
    </>
  );
}
