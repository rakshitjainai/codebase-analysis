import React from "react";
import styles from "../../styles/Home.module.sass";
import { Playfair_Display } from "next/font/google";
import { useTranslation } from "next-i18next";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "600" });

function Integrations(props) {
  const { t } = useTranslation(["home"]);
  return (
    <div
      style={{
        margin: "80px 0",
      }}
    >
      <div className={styles.integrationTitle}>
        <h3 className={styles.landingH3 + " " + playfairDisplay.className}>
          <span>Digital Credentials</span> on <span>Auto-Pilot</span>
        </h3>
      </div>
      <div className={styles.integrations}>
        <div
          className={styles.logo + " " + styles.gridComponent}
          style={{
            maxWidth: "100vw",
            gridColumnStart: "2",
            gridColumnEnd: "4",
            gridRowStart: "1",
            gridRowEnd: "3",
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gridTemplateRows: "repeat(5, 1fr)",
            alignItems: "center",
            justifyItems: "center",
          }}
        >
          <div
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "5",
              gridRowStart: "2",
              gridRowEnd: "5",
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              backgroundColor: "#2C353D",
            }}
          ></div>
          <img
            className={styles.shadow}
            src="/images/logo/logo_circle.svg"
            alt="Certopus Integrations"
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "5",
              gridRowStart: "2",
              gridRowEnd: "5",
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              backgroundColor: "#2C353D",
              "--posY": "-5px",
              "--posX": "-5px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/integrately.svg"
            alt="Certopus Integrations with Integrately"
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "3",
              gridRowStart: "1",
              gridRowEnd: "2",
              marginLeft: "30px",
              "--posY": "-10px",
              "--posX": "-10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/zapier.svg"
            alt="Certopus Integrations with Zapier"
            style={{
              gridColumnStart: "3",
              gridColumnEnd: "4",
              gridRowStart: "1",
              gridRowEnd: "3",
              "--posY": "-10px",
              "--posX": "0px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/zoom.svg"
            alt="Certopus Integrations with Zoom"
            style={{
              gridColumnStart: "4",
              gridColumnEnd: "5",
              gridRowStart: "1",
              gridRowEnd: "2",
              marginRight: "30px",
              "--posY": "-10px",
              "--posX": "10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/powerautomate.svg"
            alt="Certopus Integrations with Power Automate"
            style={{
              gridColumnStart: "4",
              gridColumnEnd: "5",
              gridRowStart: "2",
              gridRowEnd: "3",
              "--posY": "-10px",
              "--posX": "10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/thinkific.svg"
            alt="Certopus Integrations with Thinkific"
            style={{
              gridColumnStart: "4",
              gridColumnEnd: "6",
              gridRowStart: "3",
              gridRowEnd: "4",
              "--posY": "0px",
              "--posX": "10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/canvas.svg"
            alt="Certopus Integrations with Canvas"
            style={{
              gridColumnStart: "4",
              gridColumnEnd: "5",
              gridRowStart: "4",
              gridRowEnd: "5",
              "--posY": "10px",
              "--posX": "10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/moodle.svg"
            alt="Certopus Integrations with Moodle"
            style={{
              gridColumnStart: "4",
              gridColumnEnd: "5",
              gridRowStart: "5",
              gridRowEnd: "6",
              marginRight: "30px",
              "--posY": "10px",
              "--posX": "10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/sheet.svg"
            alt="Certopus Integrations with Sheets"
            style={{
              gridColumnStart: "3",
              gridColumnEnd: "4",
              gridRowStart: "4",
              gridRowEnd: "6",
              "--posY": "10px",
              "--posX": "0px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/make.svg"
            alt="Certopus Integrations with Make"
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "3",
              gridRowStart: "5",
              gridRowEnd: "6",
              marginLeft: "30px",
              "--posY": "10px",
              "--posX": "-10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/activepieces.svg"
            alt="Certopus Integrations with Active Pieces"
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "3",
              gridRowStart: "4",
              gridRowEnd: "5",
              "--posY": "10px",
              "--posX": "-10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/pabbly.svg"
            alt="Certopus Integrations with Pabbly"
            style={{
              gridColumnStart: "1",
              gridColumnEnd: "3",
              gridRowStart: "3",
              gridRowEnd: "4",
              "--posY": "0px",
              "--posX": "-10px",
            }}
          ></img>
          <img
            className={styles.shadow}
            src="/images/logo/forms.svg"
            alt="Certopus Integrations with Forms"
            style={{
              gridColumnStart: "2",
              gridColumnEnd: "3",
              gridRowStart: "2",
              gridRowEnd: "3",
              "--posY": "-10px",
              "--posX": "-10px",
            }}
          ></img>
        </div>

        <Tile
          title={t("integrations.t1")}
          description={t("integrations.s1")}
          gridRowStart={1}
          gridRowEnd={2}
          gridColumnStart={1}
          gridColumnEnd={2}
        />
        <Tile
          title={t("integrations.t2")}
          description={t("integrations.s2")}
          gridRowStart={2}
          gridRowEnd={3}
          gridColumnStart={1}
          gridColumnEnd={2}
        />
        <Tile
          title={t("integrations.t3")}
          description={t("integrations.s3")}
          gridRowStart={3}
          gridRowEnd={4}
          gridColumnStart={1}
          gridColumnEnd={3}
        />
        <Tile
          title={t("integrations.t4")}
          description={t("integrations.s4")}
          gridRowStart={3}
          gridRowEnd={4}
          gridColumnStart={3}
          gridColumnEnd={5}
        />
        <Tile
          title={t("integrations.t5")}
          description={t("integrations.s5")}
          gridRowStart={2}
          gridRowEnd={3}
          gridColumnStart={4}
          gridColumnEnd={5}
        />
        <Tile
          title={t("integrations.t6")}
          description={t("integrations.s6")}
          gridRowStart={1}
          gridRowEnd={2}
          gridColumnStart={4}
          gridColumnEnd={5}
        />
      </div>
    </div>
  );
}

export default Integrations;

function Tile(props) {
  const {
    title,
    description,
    gridColumnStart,
    gridRowStart,
    gridColumnEnd,
    gridRowEnd,
  } = props;
  return (
    <div
      className={styles.gridComponent}
      data-aos="fade-up"
      style={{
        maxWidth: "400px",
        gridColumnStart: gridColumnStart,
        gridColumnEnd: gridColumnEnd,
        gridRowStart: gridRowStart,
        gridRowEnd: gridRowEnd,
        height: "120px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#ff6e3010",
        padding: "16px",
        margin: "0 8px",
        borderRadius: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 0C5.373 0 0 5.373 0 12C0 18.627 5.373 24 12 24C18.627 24 24 18.627 24 12C24 5.373 18.627 0 12 0ZM18.707 9.707L11.147 17.267C10.959 17.455 10.705 17.56 10.44 17.56C10.175 17.56 9.92 17.455 9.733 17.267L6.28 13.814C5.889 13.423 5.889 12.791 6.28 12.4C6.671 12.009 7.303 12.009 7.694 12.4L10.44 15.146L17.293 8.293C17.684 7.902 18.316 7.902 18.707 8.293C19.098 8.684 19.098 9.316 18.707 9.707Z"
            fill="#FF6E30"
          />
        </svg>

        <h3
          style={{
            marginLeft: "10px",
            fontSize: "22px",
            fontWeight: "600",
            color: "#231F20",
          }}
        >
          {title}
        </h3>
      </div>
      <p
        style={{
          marginTop: "8px",
          fontSize: "18px",
          fontWeight: "300",
          lineHeight: "20px",
          color: "#231F20",
        }}
      >
        {description}
      </p>
    </div>
  );
}
