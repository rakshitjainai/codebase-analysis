import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface NotFoundProps {
  message?: any;
  subtitle?: any;
}

const NotFound: React.FC<NotFoundProps> = ({ message, subtitle }) => {
  const [isCertopus, setIsCertopus] = useState(false);

  useEffect(() => {
    if (
      window.location.hostname.includes("certopus") ||
      window.location.hostname.includes("localhost")
    ) {
      setIsCertopus(true);
    }
  }, []);

  return (
    <div className="p-0 main-page-wrapper">
      <Head>
        <title>Not Found {isCertopus ? "| Certopus" : ""}</title>
      </Head>

      <div className="flex flex-col items-center error-page lg:flex-row">
        <div className="order-first w-full img-holder lg:w-1/2 lg:order-last">
          <img
            src="/images/media/404.svg"
            alt="media"
            className="w-full illustration"
          />
          <img
            src="/images/media/404-q.svg"
            alt="media"
            className="shapes qus"
          />
        </div>
        <div className="w-full p-4 text-center text-wrapper lg:w-1/2 lg:text-left">
          {isCertopus && (
            <div style={{ cursor: "pointer" }} className="logo">
              <Link legacyBehavior href="/">
                <img src="/images/logo/certopus_logo.svg" alt="logo" />
              </Link>
            </div>
          )}
          {message || (
            <h1 className="font-slab">
              Sorry, <br />
              The Page Can’t <br />
              be Found.
            </h1>
          )}
          {subtitle || (
            <p className="font-source-sans-pro" style={{ fontSize: "1.65rem" }}>
              The page you are looking for might have been removed, or is not
              available.
            </p>
          )}

          <Link href="/">
            <div className="font-light text-xl/5 gap-7">
              <Button size="xl" variant="primary">
                <div className="font-medium text-lg/6">Back to Home</div>
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
