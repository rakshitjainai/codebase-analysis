import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import { VideoTag } from "react-video-tag";
import { InView } from "react-intersection-observer";
import { useTranslation } from "next-i18next";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "600" });

function FeaturesSection(props) {
  const { t } = useTranslation(["home"]);

  const Content = [
    {
      title: t("feature.t1"),
      desc: t("feature.s1"),
      color: "#AB5762",
      video: "/videos/landing4.webm",
      fallback: "/videos/landing4.mp4",
    },
    {
      title: t("feature.t2"),
      desc: t("feature.s2"),
      color: "#3D2F5D",
      video: "/videos/landing2.webm",
      fallback: "/videos/landing2.mp4",
    },
    {
      title: t("feature.t3"),
      desc: t("feature.s3"),
      color: "#5D2F2F",
      video: "/videos/landing1.webm",
      fallback: "/videos/landing1.mp4",
    },
    {
      title: t("feature.t4"),
      desc: t("feature.s4"),
      color: "#34585A",
      video: "/videos/landing3.webm",
      fallback: "/videos/landing3.mp4",
    },
  ];

  return Content.map((item, i) => (
    <div key={i} className={styles.features}>
      <div
        className={`${styles.mainCard} flex items-center justify-center relative rounded-2xl transition-colors duration-300`}
      >
        <InView as="div">
          <div
            className={`${styles.bgVideo} ${styles.hideM} max-w-full aspect-video`}
          >
            <video
              preload="none"
              playsInline
              autoPlay
              muted
              loop
              className="rounded-[20px]"
            >
              <source src={item.video} type="video/webm" />
              <source src={item.fallback} type="video/mp4" />
            </video>
          </div>
          <div
            className={`${styles.hideM} border border-white/20 overflow-hidden z-2 rounded-[20px] max-w-full aspect-video`}
          >
            <video
              preload="none"
              playsInline
              autoPlay
              muted
              loop
              className="rounded-[20px]"
            >
              <source src={item.video} type="video/webm" />
              <source src={item.fallback} type="video/mp4" />
            </video>
          </div>
        </InView>
      </div>
      <div className="flex-1 p-8 flex flex-col justify-center">
        <h3
          className={`${playfairDisplay.className} text-2xl md:text-3xl lg:text-5xl xl:text-5xl`}
          style={{ color: item.color }}
        >
          {item.title}
        </h3>
        <p className="text-[#231F20] text-xl leading-6 my-4">{item.desc}</p>
        <Link
          href="https://app.certopus.com"
          className="underline"
          style={{ color: item.color }}
        >
          {t("feature.live")} <span>&#8594;</span>
        </Link>
      </div>
    </div>
  ));
}

export default FeaturesSection;
