import { Inter, Playfair_Display } from "next/font/google";
import { Metadata } from "next";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Free Certificate Designer | Certopus",
  description:
    "Design professional certificates effortlessly with Certopus. Create stunning certificates for schools, businesses, and events in minutes.",
  keywords:
    "certificate designer, free certificate maker, online certificate creator, Certopus certificate tool",
  openGraph: {
    title: "Free Certificate Designer | Certopus",
    description:
      "Create stunning certificates with ease. Certopus provides a feature-packed online tool for designing professional-grade certificates.",
    type: "website",
  },
};

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] bg-cover bg-center">
      <div className="max-w-[120rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        <div className="flex justify-center">
          <a
            className="inline-flex items-center gap-x-2 bg-white border border-gray-200 text-sm text-gray-800 p-1 ps-3 rounded-full transition hover:border-gray-300 focus:outline-none focus:border-gray-300"
            href="#certificate-designer"
          >
            Try It Now!
            <span className="py-1.5 px-2.5 inline-flex justify-center items-center gap-x-2 rounded-full bg-gray-200 font-semibold text-sm text-gray-600">
              <svg
                className="shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </span>
          </a>
        </div>
        <div className="mt-5 max-w-5xl text-center mx-auto">
          <h1
            className={`${playfairDisplay.className} block font-bold text-gray-800 text-4xl md:text-5xl lg:text-6xl whitespace-normal leading-tight`}
          >
            Free Certificate{" "}
            <span className="bg-clip-text bg-gradient-to-tl from-[#FF6634] to-[#FF6634] text-transparent">
              Designer
            </span>
          </h1>
        </div>
        <div className="mt-5 max-w-3xl text-center mx-auto">
          <p className="text-lg text-gray-600 font-semibold">
            Design Certificates Effortlessly with Certopus
          </p>
          <p className="text-lg text-gray-600">
            Looking for a fast, easy way to create stunning certificates?
            Certopus' Free Certificate Designer is a feature-packed online tool
            that helps you create professional-grade certificates for schools,
            businesses, and events in minutes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
