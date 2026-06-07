import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import BookMeetingBtn from "./BookMeetingBtn";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import { brandColors } from "@/lib/theme";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

function SocialSharing(props) {
  const { t } = useTranslation(["home"]);
  // You can define some CSS styles for the card
  const cardStyle = {
    overflow: "hidden",
    display: "flex",
    flex: "1",
    borderRadius: "16px",
    flexDirection: "column",
    position: "relative",
    margin: "64px 0",
    minHeight: "450px",
  };

  const contentStyle = {
    padding: "32px",
    flex: "1",
    display: "flex",
    flexDirection: "column",
  };

  const titleStyle = {
    fontSize: "36px",
    color: brandColors.primary.DEFAULT,
    marginBottom: "32px",

    width: "100%",
    display: "flex",
    alignItems: "center",
  };

  const preTitleStyle = {
    fontSize: "18px",
    color: "#ff6e30",

    width: "100%",
    display: "flex",
    alignItems: "center",
  };

  const subtitleStyle = {
    fontSize: "18px",
    color: "#231F20",
    margin: "0",
    fontWeight: "300",
    marginBottom: "auto",
  };

  return (
    <div className={styles.socialSharing}>
      <div style={cardStyle}>
        <div style={contentStyle}>
          <h3
            className={playfairDisplay.className}
            style={preTitleStyle}
            data-aos="fade-up"
            data-aos-once="true"
          >
            {t("social.sub")}
          </h3>
          <h2
            className={playfairDisplay.className}
            style={titleStyle}
            data-aos="fade-up"
            data-aos-once="true"
          >
            {t("social.title")}
          </h2>
          <p style={subtitleStyle} data-aos="fade-up" data-aos-once="true">
            {t("social.description")}
          </p>
          <Link href="https://cal.com/vraj-certopus/30min">
            <Button variant="default" size="xl" className="text-lg">
              {t("bookDemo")}
              <MoveRight />
            </Button>
          </Link>
        </div>
      </div>

      {/* 10x10 grid */}
      <div
        className={styles.grid}
        style={{ position: "relative", minHeight: "300px", width: "100%" }}
      >
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "3",
            gridColumnEnd: "9",
            gridRowStart: "2",
            gridRowEnd: "11",
            zIndex: "10",
            objectFit: "contain",
          }}
          src="/images/landing/socialphone.png"
          alt="Certopus Social"
          data-aos="fade-up"
          // style={{
          //   height: "fit-content",
          // }}
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "1",
            gridColumnEnd: "4",
            gridRowStart: "8",
            gridRowEnd: "10",
            objectFit: "contain",
          }}
          src="/images/landing/social1.png"
          alt="image"
          data-aos-delay="200"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "1",
            gridColumnEnd: "2",
            gridRowStart: "6",
            gridRowEnd: "8",
            objectFit: "contain",
          }}
          src="/images/landing/social2.png"
          alt="image"
          data-aos-delay="4000"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "2",
            gridColumnEnd: "3",
            gridRowStart: "5",
            gridRowEnd: "7",
            objectFit: "contain",
          }}
          src="/images/landing/social3.png"
          alt="image"
          data-aos-delay="600"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "2",
            gridColumnEnd: "4",
            gridRowStart: "1",
            gridRowEnd: "3",
            objectFit: "contain",
          }}
          src="/images/landing/social4.png"
          alt="image"
          data-aos-delay="2000"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "8",
            gridColumnEnd: "9",
            gridRowStart: "1",
            gridRowEnd: "2",
            objectFit: "contain",
          }}
          src="/images/landing/social5.png"
          alt="image"
          data-aos-delay="500"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "9",
            gridColumnEnd: "11",
            gridRowStart: "4",
            gridRowEnd: "6",
            transform: "translateX(20%)",
            objectFit: "contain",
          }}
          src="/images/landing/social6.png"
          alt="image"
          data-aos-delay="1500"
          data-aos="zoom-in"
        />
        <Image
          fill="responsive"
          style={{
            gridColumnStart: "9",
            gridColumnEnd: "10",
            gridRowStart: "8",
            gridRowEnd: "9",
            objectFit: "contain",
          }}
          src="/images/landing/social7.png"
          alt="image"
          data-aos-delay="1000"
          data-aos="zoom-in"
        />
      </div>
    </div>
  );
}

export default SocialSharing;
