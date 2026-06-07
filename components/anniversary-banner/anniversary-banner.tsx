import Image from "next/image";
import { Calendar, Briefcase, Star } from "lucide-react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function AnniversaryBanner() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleClick = () => {
    if (isMobile) {
      router.push("https://tally.so/r/wozR05");
    }
  };

  return (
    <div
      className={`w-full mx-auto bg-[#EBF5FD] py-2.5 px-4 md:px-6 lg:px-8 rounded-xl ${
        isMobile ? "cursor-pointer" : ""
      }`}
      onClick={handleClick}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        {/* Left section */}
        <div className="flex flex-col sm:flex-row items-center mb-3 md:mb-0 w-full md:w-auto">
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 mb-2 sm:mb-0 sm:mr-3 flex-shrink-0">
            <Image
              src="/images/anniversary-logo.png"
              alt="3 Year Anniversary"
              width={100}
              height={100}
              className="object-contain"
            />
          </div>
          <div>
            <h2 className="text-[#1E88E5] text-lg md:text-xl font-bold mb-1 font-playfair">
              Anniversary Sale - We Turned 3!
            </h2>
            <p className="text-gray-500 text-xs md:text-sm mb-0.5">
              We're thrilled to celebrate 3 amazing years with you!
            </p>
            <p className="text-gray-500 text-xs md:text-sm">
              We want to thank you for being part of our journey with 3 special
              anniversary deals!
            </p>
          </div>
        </div>

        {/* Right section with plans */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full md:w-auto max-w-md md:max-w-lg">
          {[
            {
              icon: <Calendar className="h-4 w-4 text-[#1E88E5]" />,
              title: "Monthly Plan",
              desc: "Get first month free with monthly plan",
              link: "https://app.certopus.com/",
            },
            {
              icon: <Briefcase className="h-4 w-4 text-[#1E88E5]" />,
              title: "Yearly Plan",
              desc: "Get 3 months free with annual subscription",
              link: "https://tally.so/r/wozR05",
            },
            {
              icon: <Star className="h-4 w-4 text-[#1E88E5]" />,
              title: "2-Year Plan",
              desc: "Pay for 2 years, get 3-year subscription",
              link: "https://tally.so/r/nGbRVk",
            },
          ].map((plan, index) => (
            <a
              key={index}
              href={plan.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg p-2 shadow-sm flex flex-col items-center text-center border border-gray-200 w-full sm:w-[100px] md:w-[120px] cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="bg-[#E3F2FD] p-2 rounded-lg mb-1">
                {plan.icon}
              </div>
              <h3 className="text-[#1E88E5] font-semibold text-sm mb-0.5">
                {plan.title}
              </h3>
              <p className="text-xs text-gray-500 mb-1 leading-tight">
                {plan.desc}
              </p>
              <span className="bg-[#1E88E5] text-white text-[8px] font-semibold px-2 py-0.5 rounded-full inline-block mt-auto">
                CLAIM
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
