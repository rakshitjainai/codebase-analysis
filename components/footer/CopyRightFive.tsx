import React from "react";
import Link from "next/link";

// Define a type for the social content
interface SocialContent {
  link: string;
  icon: string;
}

const socialContent: SocialContent[] = [
  { link: "https://linkedin.com/company/certopus", icon: "fa-linkedin" },
  { link: "https://instagram.com/certopus", icon: "fa-instagram" },
  { link: "https://twitter.com/certopus", icon: "fa-twitter" },
];

const CopyRightFive: React.FC = () => {
  return (
    <div className="bg-white border-t border-t-[rgba(0,0,0,0.08)] py-[35px] pb-[15px] mt-[45px]">
      <div className="flex flex-col md:flex-row items-center md:justify-between text-center md:text-left space-y-6 md:space-y-0">
        {/* Contact Section */}
        <div className="md:flex-shrink-0 order-1 md:order-1">
          <div className="flex space-x-4 justify-center md:justify-start">
            <Link
              href="tel:+919558817787"
              className="text-base text-black hover:text-black no-underline hover:underline"
            >
              Call Us
            </Link>
            <Link
              href="mailto:support@certopus.com"
              className="text-base text-black hover:text-black no-underline hover:underline"
            >
              Email Us
            </Link>
          </div>
        </div>

        {/* Social Icons Section */}
        <div className="md:flex-shrink-0 order-2 md:order-3">
          <div className="flex space-x-4 justify-center md:justify-end">
            {socialContent.map((val, i) => (
              <a
                key={i}
                href={val.link}
                target="_blank"
                rel="noreferrer"
                className="text-base text-black hover:text-black no-underline transform transition-transform duration-200 hover:-translate-y-1"
              >
                <i className={`fa ${val.icon} text-xl`} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright Section */}
        <div className="order-3 md:order-2">
          <p className="text-gray-700 text-base">
            Copyright @{new Date().getFullYear()}{" "}
            <a
              href="https://devsquirrel.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-black no-underline hover:underline"
            >
              DevSquirrel Technologies Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CopyRightFive;
