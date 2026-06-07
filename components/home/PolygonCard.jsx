import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import { useTranslation } from "next-i18next";
import { brandColors } from "@/lib/theme";
import { Button } from "../ui/button";
import { MoveRight } from "lucide-react";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "500",
});

function PolygonCard(props) {
  // You can pass the card data as props
  const { button, index, subStyle, imgStyle, imgClass } = props;

  const { t } = useTranslation(["home"]);

  // You can define some CSS styles for the card
  const cardStyle = {
    background:
      "linear-gradient(97deg, rgb(255 250 250 / 98%) 11.2%, #F5CBE3 78.38%)",
    display: "flex",
    margin: "8px",
    border: "solid 1px rgb(245, 203, 227)",
    flex: "1",
    borderRadius: "16px",
    flexDirection: "column",
    position: "relative",
    "--soft-shadow-color": "#F5CBE380",
  };

  const imageStyle = imgStyle || {
    maxWidth: "40%",
    height: "auto",
    maxHeight: "80%",
    objectFit: "cover",
    position: "absolute",
    right: "10%",
    bottom: "10%",
  };

  const contentStyle = {
    padding: "32px",
    paddingRight: "0",
    flex: "1",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  const titleStyle = {
    fontSize: "36px",
    fontWeight: "500",
    margin: "0",
    width: "100%",
    display: "flex",
    alignItems: "center",
  };

  const buttonStyle = {
    height: "40px",
    color: "#231F20",
    marginLeft: "32px",
    display: "inline-block",
  };

  const iconTextStyle = {
    fontSize: "16px",
    lineHeight: "20px",
    color: "#231F20",
    margin: "16px",
  };

  return (
    <div
      id="polygonIdCard"
      className={styles.polygonCard + " " + styles.cardSoftShadow}
      style={cardStyle}
    >
      <div style={contentStyle}>
        <h2
          className={playfairDisplay.className}
          style={titleStyle}
          data-aos="fade-up"
          data-aos-once="true"
          data-aos-delay={300 * ((index || 0) + 1)}
        >
          {t("polygon.title")}
        </h2>

        <p
          className={styles.polygonSubtitle}
          data-aos="fade-up"
          data-aos-once="true"
          data-aos-delay={600 * ((index || 0) + 1)}
        >
          {t("polygon.sub")}
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginBottom: "16px",
            }}
          >
            <img src="/images/landing/w3c.svg" alt="W3C Logo" />
            <span style={iconTextStyle}>W3C Verifiable Credentials</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginBottom: "16px",
            }}
          >
            <img src="/images/landing/openbadges.svg" alt="Openbagdes 3.0" />
            <span style={iconTextStyle}>Openbadges 3.0 Compatible</span>
          </div>
        </div>
        <div className="flex flex-row">
          <Link href="https://app.certopus.com">
            <Button variant="default" size="xl" className="text-lg w-[150px]">
              {t("getStartedBtn")}
            </Button>
          </Link>
          <Link href="https://cal.com/vraj-certopus/30min">
            <Button variant="link" size="xl" className="text-lg">
              <div className="flex items-center gap-2">
              {t("bookDemo")}
              <MoveRight />
              </div>
            </Button>
          </Link>
        </div>
      </div>
      <img
        className={imgClass + " " + styles.hideT}
        src="/images/landing/polygon.svg"
        alt="Polygon ID Credentials"
        style={imageStyle}
      />
    </div>
  );
}

export default PolygonCard;
