import React from "react";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import ModalVideo from "react-modal-video";
import Image from "next/image";
import SocialProof from "./SocailProof";
import { Playfair_Display } from "next/font/google";
import { useTranslation } from "next-i18next";
import { Button } from "../ui/button";
import { MoveRight } from "lucide-react";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

interface GetStartedProps {
  // You can pass the card data as props
  image?: string;
  title?: string;
  subtitle?: string;
  button?: string;
  backgroundColor?: string;
  index?: number;
}

interface TileProps {
  title: string;
  subtitle: string;
  index: string;
}

function GetStarted(props: GetStartedProps) {
  const [isOpen, setOpen] = React.useState(false);
  const { t } = useTranslation(["home"]);

  return (
    <>
      <div className={styles.getStarted}>
        {/* <img
          src="images/shape/bgLanding.svg"
          alt="shape"
          className="shapes"
          style={{
            position: "absolute",
            transform: "scaleX(-1) scaleY(-1)",
            left: "0",
            top: "5%",
            height: "80%",
          }}
        /> */}
        {/* Left part */}
        <div className={styles.layoutCards}>
          <h3 className={styles.landingH3 + " " + playfairDisplay.className}>
            {t("getStarted.title")}
            <span>Certopus</span>
          </h3>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "20px",
              color: "#2C353D",
              margin: "20px 0",
            }}
          >
            {t("getStarted.sub")}
          </p>
          <Tile
            title={t("getStarted.t1")}
            subtitle={t("getStarted.s1")}
            index="1"
          />
          <Tile
            title={t("getStarted.t2")}
            subtitle={t("getStarted.s2")}
            index="2"
          />
          <Tile
            title={t("getStarted.t3")}
            subtitle={t("getStarted.s3")}
            index="3"
          />
          <Tile
            title={t("getStarted.t4")}
            subtitle={t("getStarted.s4")}
            index="4"
          />
          <br />
          <Link href="https://cal.com/vraj-certopus/30min">
            <Button size="xl" className="text-lg">
              {t("bookDemo")}
              <MoveRight/>
            </Button>
          </Link>
        </div>
        {/* Right part */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderRadius: "16px",
            margin: "32px",
            alignItems: "center",
            justifyContent: "center",
            // backgroundColor: "#FF6e3010",
          }}
        >
          <div
            style={
              {
                objectFit: "contain",
                display: "flex",
                position: "relative",
                "--soft-shadow-color":
                  "linear-gradient(-45deg, #ff6e3090 0%, #231F2090 100%)",
                // boxShadow: "0 0 0 1px rgba(9,11,20,.9), 0 3px rgba(9,11,20,.8), 0 7px 8px rgba(9,11,20,.6), 0 9px 11px rgba(9,11,20,.6)",
              } as React.CSSProperties & { [key: string]: string }
            }
          >
            <div
              className={styles.cardSoftShadow}
              style={{
                background:
                  "linear-gradient(-45deg, #ff6e30 0%, ##231F20 100% ) !important",
              }}
            >
              <ModalVideo
                channel="youtube"
                isOpen={isOpen}
                videoId="KqZ7_b9JLf4"
                onClose={() => setOpen(false)}
              />
            </div>
            <Image
              width={720}
              height={(720 * 9) / 16}
              style={{
                borderRadius: "12px",
                border: "1px solid #000",
                width: "100%",
                height: "auto",
              }}
              src="https://ik.imagekit.io/certopus/extras/certopus_intro_thumbnail.png"
              alt="Certopus Get Started Video"
            />
            <div
              style={{
                position: "absolute",
                height: "100%",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              onClick={() => setOpen(true)}
            >
              <div
                className={styles.zoom}
                style={{
                  padding: "16px",
                  borderRadius: "50%",
                  backdropFilter: "blur(4px)",
                  backgroundColor: "rgba(255, 255, 255, 0.32)",
                }}
              >
                <img src="/images/icon/66.svg" width="60px" alt="icon" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <SocialProof />
    </>
  );
}

export default GetStarted;

function Tile(props: TileProps) {
  return (
    <div
      className={styles.tile}
      data-aos="fade-right"
      data-aos-once="true"
      data-aos-delay={100 * parseInt(props.index)}
      style={{ marginBottom: "2px" }}
    >
      <div className="flex items-start">
        <div className="mt-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 0C5.373 0 0 5.373 0 12C0 18.627 5.373 24 12 24C18.627 24 24 18.627 24 12C24 5.373 18.627 0 12 0ZM18.707 9.707L11.147 17.267C10.959 17.455 10.705 17.56 10.44 17.56C10.175 17.56 9.92 17.455 9.733 17.267L6.28 13.814C5.889 13.423 5.889 12.791 6.28 12.4C6.671 12.009 7.303 12.009 7.694 12.4L10.44 15.146L17.293 8.293C17.684 7.902 18.316 7.902 18.707 8.293C19.098 8.684 19.098 9.316 18.707 9.707Z"
              fill="#FF6E30"
            />
          </svg>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            margin: "0 16px",
          }}
        >
          <h4
            className={styles.tileTitle}
            style={{
              fontSize: "18px",
              lineHeight: "1.4",
              marginBottom: "-4px",
            }}
          >
            {props.title}
          </h4>
          <p
            className={styles.tileSubtitle}
            style={{ fontSize: "14px", lineHeight: "1.3" }}
          >
            {props.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

interface GetStartedEndProps {
  // Add any props if needed
}

function GetStartedEnd(props: GetStartedEndProps) {
  const { t } = useTranslation(["home"]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 32px",
        textAlign: "center",
        position: "relative",
      }}
    >
      <img
        className={styles.rotateClockwise + " " + styles.hideM}
        style={{
          position: "absolute",
          top: "0",
          left: "0",
        }}
        src="images/shape/40.svg"
      ></img>
      <img
        className={styles.rotateCounterClockwise + " " + styles.hideM}
        style={{
          position: "absolute",
          bottom: "0",
          right: "0",
        }}
        src="images/shape/35.svg"
      ></img>
      <h3 className={styles.landingH3 + " " + playfairDisplay.className}>
        Ready to start issuing <span>Digital Credentials</span>?
      </h3>
      <p
        style={{
          width: "70%",
          marginTop: "12px",
          marginBottom: "32px",
        }}
      >
        Free expert advice on how to create and deliver digital certificates and
        badges that suit your needs and goals.
      </p>
      <Link href="https://cal.com/vraj-certopus/30min">
        <Button>{t("bookDemo")}</Button>
      </Link>
    </div>
  );
}

export { GetStartedEnd };
