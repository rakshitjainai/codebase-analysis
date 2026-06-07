import React from "react";
import Link from "next/link";

// Define the type for social content items
type SocialContent = {
  icon: string;
  link: string;
};

const socialContent: SocialContent[] = [
  {
    icon: "fa-linkedin",
    link: "https://in.linkedin.com/company/certopus",
  },
  {
    icon: "fa-instagram",
    link: "https://www.instagram.com/certopus",
  },
  {
    icon: "fa-twitter",
    link: "https://twitter.com/certopus",
  },
];

const CopyRightThree: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center py-4">
      <ul className="flex space-x-4 mb-4 lg:mb-0">
        <li>
          <Link legacyBehavior href="/terms-conditions">
            <a className="text-black hover:underline">Privacy & Terms.</a>
          </Link>
        </li>
        <li>
          <Link legacyBehavior href="mailto:support@certopus.com">
            <a className="text-black hover:underline">Contact Us</a>
          </Link>
        </li>
      </ul>
      <p className="text-center text-gray-600 mb-4 lg:mb-0">
        Copyright @{new Date().getFullYear()}{" "}
        <a
          href="https://devsquirrel.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:underline"
        >
          DevSquirrel Technologies Pvt. Ltd.
        </a>
      </p>
      <ul className="flex justify-center lg:justify-end space-x-4">
        {socialContent.map((val, i) => (
          <li key={i}>
            <a
              href={val.link}
              target="_blank"
              rel="noreferrer"
              className="text-black hover:text-gray-700 transform transition-transform duration-200 hover:translate-y-[-5px]"
            >
              <i className={`fa ${val.icon} text-2xl`}></i>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CopyRightThree;
