import React, { useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import LandingSolidCard from "@/components/home/LandingSolidCard";
import { FaFileSignature } from "react-icons/fa";
import { BsFillImageFill } from "react-icons/bs";
import AOS from "aos";
import "aos/dist/aos.css";
import { MdOutlineDesignServices } from "react-icons/md";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

const additionalTools = [
  {
    title: "Signature Background Remover",
    subtitle:
      "Remove backgrounds from signatures for a professional, polished look.",
    button: "Try Now",
    link: "/tools/signature-background-remover",
    icon: (
      <img
        src="\images\bg-remove.png"
        alt="Background Remover Icon"
        className="text-white hidden sm:block w-auto sm:h-[50px] md:h-[50px] lg:h-[120px] xl:h-[140px]"
        style={{ filter: "invert(1) brightness(2)" }}
      />
    ),
  },
  {
    title: "Digital Signature Creator",
    subtitle:
      "Design elegant digital signatures with customizable fonts and colors.",
    button: "Try Now",
    link: "/tools/signature-creator",
    icon: (
      <FaFileSignature className="text-white hidden sm:block w-auto sm:h-[50px] md:h-[50px] lg:h-[120px] xl:h-[140px]" />
    ),
  },
  {
    title: "Design Tool",
    subtitle: "Create stunning designs with our easy-to-use design tool.",
    button: "Try Now",
    link: "https://design.certopus.com/",
    icon: (
      <MdOutlineDesignServices className="text-white hidden sm:block w-auto sm:h-[50px] md:h-[50px] lg:h-[120px] xl:h-[140px]" />
    ),
  },
];

const AdditionalTools = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="container mx-auto px-4 text-center mt-20">
      <h2 className={`${playfairDisplay.className} text-4xl font-bold`}>
        Additional <span className="text-[#FF6634]">Certopus</span> Tools
      </h2>
      <p className="text-lg mt-2">
        Enhance your workflow with these powerful tools
      </p>

      {/* 1x3 Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {additionalTools.map((tool, index) => (
          <LandingSolidCard
            key={index}
            title={tool.title}
            subtitle={tool.subtitle}
            button={tool.button}
            backgroundColor="#072056"
            icon={
              <div
                className="relative flex justify-center items-center w-full h-auto"
                data-aos="fade-up"
                data-aos-once="true"
                data-aos-delay={index * 600}
              >
                {tool.icon}
              </div>
            }
            link={tool.link}
            index={index + 1}
          />
        ))}
      </div>
    </div>
  );
};

export default AdditionalTools;
