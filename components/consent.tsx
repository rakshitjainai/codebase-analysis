import React, { useEffect, useState } from "react";
import { setCookie, hasCookie } from "cookies-next";

const Consent: React.FC = () => {
  const [consent, setConsent] = useState<boolean>(true);

  useEffect(() => {
    const checkCookie = async () => {
      const hasC = await hasCookie("localConsent");
      setConsent(hasC as boolean);
    };
    checkCookie();
  }, []);

  const acceptCookie = () => {
    setConsent(true);
    setCookie("localConsent", true, { maxAge: 60 * 60 * 24 * 365 });
    // @ts-ignore
    gtag("consent", "update", {
      ad_storage: "granted",
      analytics_storage: "granted",
    });
    console.log("accepting cookies");
  };

  const closeP = () => {
    setConsent(true);
    console.log("closing");
  };

  const denyCookie = () => {
    setConsent(true);
    setCookie("localConsent", false, { maxAge: 60 * 60 * 24 * 365 });
    console.log("denying cookie");
  };

  if (consent === true) {
    return null;
  }

  return (
    <div className="fixed p-5 m-4 bg-white border border-black rounded-lg z-100 bottom-5">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 p-2 bg-gray-200 rounded-full">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/cookie.png"
            alt="cookie"
          />
        </div>
        <span className="py-4 text-sm leading-5 text-justify text-gray-600">
          We use <span className="underline">cookies</span> to enhance your
          browsing experience <br /> and analyze our traffic. By clicking
          "Accept All", you
          <br /> consent to our use of cookies. Visit Privacy Policy for
          details.
        </span>
        <div className="flex space-x-2">
          <button
            style={{
              border: "0.5px solid rgba(0, 0, 0, 0.16)",
              borderRadius: "20px 10px 10px 20px",
              fontSize: "12px",
              padding: "8px 30px",
            }}
            onClick={closeP}
          >
            Close
          </button>
          <button
            style={{
              background: "rgb(244, 245, 250)",
              border: "0.5px solid rgba(0, 0, 0, 0.16)",
              borderRadius: "10px 20px 20px 10px",
              fontSize: "12px",
              padding: "8px 24px",
            }}
            onClick={acceptCookie}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Consent;
