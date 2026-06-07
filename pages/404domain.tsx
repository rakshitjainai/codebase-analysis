import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";

interface NotFoundProps {
  message?: string;
}

const NotFound: React.FC<NotFoundProps> = ({ message }) => {
  const [link, setLink] = useState<string>("");

  useEffect(() => {
    setLink("https://" + window.location.host.split(".").slice(-2).join("."));
  }, []);

  return (
    <div className="main-page-wrapper p-0">
      <Head>
        <title>Not Found</title>
      </Head>

      <div className="error-page flex lg:flex-row flex-col items-center">
        <div className="img-holder lg:w-1/2 w-full order-first lg:order-last">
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

        <div className="text-wrapper lg:w-1/2 w-full text-center lg:text-left p-4">
          {message || (
            <h1 className="font-slab">
              Sorry, <br />
              The Page Can’t <br />
              be Found.
            </h1>
          )}
          <p className="font-source-sans-pro">
            The page you are looking for might have been removed, or is not
            available.
          </p>

          <Link
            href="/"
            className="back-home font-source-sans-pro d-flex justify-center lg:justify-start mt-4"
          >
            <span style={{ cursor: "pointer" }}>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
