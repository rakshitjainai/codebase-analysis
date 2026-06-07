import React, { useEffect, useState, FormEvent } from "react";
import { setCookie, hasCookie } from "cookies-next";

const BookPopup: React.FC = () => {
  const [submit, setSubmit] = useState<boolean>(true);
  const [visible, setVisible] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const checkCookie = async () => {
      const hasC = await hasCookie("localsubmitBook");
      setSubmit(hasC as boolean);
    };
    checkCookie();
    setTimeout(() => {
      setVisible(true);
    }, 10000);
  }, []);

  const acceptCookie = () => {
    setSubmit(true);
    setCookie("localsubmitBook", true, { maxAge: 60 * 60 * 24 * 365 });
  };

  const closeP = () => {
    setSubmit(true);
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    const email = (e.currentTarget[0] as HTMLInputElement).value;

    try {
      const response = await fetch(
        "https://api.certopus.com/v1/download_book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          mode: "cors",
          body: JSON.stringify({
            email,
            referer: window.location.href,
            via: document.referrer,
          }),
        }
      );
      const data = await response.json();
      setLoading(false);
      if (data.message === "success") {
        alert("Email sent successfully");
        acceptCookie();
      } else {
        alert(data.message || "Email not sent");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setLoading(false);
      alert("An error occurred. Please try again.");
    }
  };

  // Only render if the popup is visible and form not submitted
  if (submit || !visible) return null;

  return (
    <div className="fixed bottom-0 z-[100001] p-5 h-[330px] bg-white border-[3px] border-[#FFAF46] rounded-[20px] bg-cover m-[2vw] w-[600px] lg:bg-[url('https://ik.imagekit.io/yfetaruyc/book_gdobJ3UMMT.png')] max-w-full">
      <div className="flex flex-row h-full">
        <div className="flex flex-col justify-evenly flex-1">
          <span className="font-sourceSansPro font-bold text-[#FF6335] text-[16px] pt-2">
            Building a certification program with
          </span>
          <span className="font-sourceSansPro font-bold text-[#FF6335] text-[32px]">
            Digital Credentials
          </span>
          <span className="text-[14px] leading-[18px] text-justify font-semibold text-gray-500 mt-[-4px]">
            Want to create a certification program that boosts your brand,
            engages your audience, and validates their skills? Learn how to do
            it with digital credentials in our free ebook. Download it now and
            start building your own certification program today.👇
          </span>
          {/* Single form for email input */}
          <form className="flex items-center mt-5" onSubmit={handleFormSubmit}>
            <input
              type="email"
              placeholder="Enter your work email"
              required
              className="flex-1 h-10 rounded-l-lg border border-[#FFAF46] px-3 font-semibold text-[14px]"
            />
            <button
              type="submit"
              className="h-10 bg-[#FFAF46] rounded-r-lg font-semibold text-[12px] px-4 text-white flex items-center justify-center w-[100px]"
            >
              {loading ? "Loading..." : "EMAIL ME"}
            </button>
          </form>

          <button
            className="absolute top-0 right-0 text-[12px] p-3"
            onClick={closeP}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18"
                stroke="#FFAF46"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 6L18 18"
                stroke="#FFAF46"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="hidden lg:block flex-1"></div>
      </div>
    </div>
  );
};

export default BookPopup;
