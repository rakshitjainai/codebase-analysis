import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import BookMeetingBtn from "./BookMeetingBtn";
import Image from "next/image";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "600" });

function Testimonials(props) {
  return (
    <div className={styles.testimonials} key="supportCard" data-aos="fade-up">
      <div className={styles.rows}>
        <div style={{ flex: 3 }}>
          <Tile
            color="var(--certopus-burgundy)"
            position={{
              left: "5%",
            }}
            personName="Yan Kugel"
            designation="Director"
            logo="/images/landing/qualistery.svg"
            dataAos="fade-right"
          >
            As an education provider for the pharmaceutical industry, we need to
            issue high-quality and traceable certificates.
            <strong>
              {" "}
              Certopus allows us to do it easily and efficiently.
            </strong>
          </Tile>
        </div>

        <div style={{ flex: 4 }}>
          <Tile
            color="var(--certopus-voilet)"
            position={{
              left: "25%",
            }}
            personName="George Morris"
            designation="Founder"
            logo="/images/landing/platform.svg"
            profileImg="/images/landing/george.png"
            dataAos="fade-left"
          >
            Certopus has{" "}
            <strong>saved our training company time and money</strong> by
            streamlining the administration and issuing of student certificates.
            <strong>
              {" "}
              The interface is very user friendly and the service support is
              excellent.
            </strong>
          </Tile>
        </div>
      </div>
      <div className={styles.rows}>
        <div style={{ flex: 4 }}>
          <Tile
            color="var(--certopus-brown)"
            position={{
              right: "25%",
            }}
            personName="Abhinav Kapadia"
            designation="CFO"
            reverse
            profileImg="/images/landing/abhinav.webp"
            logo="/images/landing/pdeu.png"
            dataAos="fade-right"
          >
            We were actively looking for a digital credentialing solution and
            Certopus met all of our requirements. We reduced our{" "}
            <strong>
              costs by over 90% and increased student engagement by over 50%
            </strong>{" "}
            than our traditional certificates.
          </Tile>
        </div>
        <div style={{ flex: 3 }}>
          <Tile
            color="var(--certopus-teal)"
            position={{
              right: "5%",
            }}
            personName="Andrew Pepper"
            designation="Director"
            reverse
            logo="/images/landing/accri.png"
            dataAos="fade-left"
          >
            Our experience using Certopus has been{" "}
            <strong>incredibly positive</strong>, to highlight three aspects
            that particularly are{" "}
            <strong>
              10/10: its ease of use and navigation, its ability to generate
              creatively designed certificates, and its impeccable automation
              functionality.
            </strong>
          </Tile>
        </div>
      </div>
    </div>
  );
}

function Tile(props) {
  const {
    profileImg,
    personName,
    designation,
    logo,
    position,
    color,
    text,
    reverse,
    dataAos,
    style,
    imgStyle,
  } = props;
  return (
    <div
      data-aos={dataAos}
      key={personName}
      style={{
        display: "flex",
        flexDirection: reverse ? "row-reverse" : "row",
        height: "280px",
        backgroundColor: color,
        margin: "8px",
        borderRadius: "16px",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <svg
        width="105"
        height="79"
        viewBox="0 0 105 79"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "-10px",
          zIndex: "-1",
          ...position,
        }}
      >
        <g style={{ mixBlendMode: "luminosity" }} opacity="0.3">
          <path
            d="M0 35.3182C0 34.4542 0.223907 33.6049 0.649889 32.8531L24.0274 -8.40133C24.9344 -10.0019 26.647 -10.9751 28.4862 -10.9351L40.7999 -10.6674C44.4194 -10.5887 46.7581 -6.80881 45.213 -3.5347L30.8666 26.8661C29.3014 30.1828 31.7209 34 35.3883 34H42C44.7614 34 47 36.2386 47 39V74C47 76.7614 44.7614 79 42 79H5C2.23858 79 0 76.7614 0 74V35.3182Z"
            fill="#F0F8FF"
          />
          <path
            d="M56.5 35.3182C56.5 34.4542 56.7239 33.6049 57.1499 32.8531L80.5274 -8.40133C81.4344 -10.0019 83.147 -10.9751 84.9862 -10.9351L97.2999 -10.6674C100.919 -10.5887 103.258 -6.80881 101.713 -3.5347L87.3666 26.8661C85.8014 30.1828 88.2209 34 91.8883 34H98.5C101.261 34 103.5 36.2386 103.5 39V74C103.5 76.7614 101.261 79 98.5 79H61.5C58.7386 79 56.5 76.7614 56.5 74V35.3182Z"
            fill="#F0F8FF"
          />
        </g>
      </svg>
      {profileImg && (
        <Image
          src={profileImg}
          alt={personName}
          width={280}
          height={280}
          className={styles.hideM}
          style={imgStyle}
        />
      )}

      <div
        className={styles.height}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          marginTop: "auto",
          padding: "32px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: reverse ? "row-reverse" : "row",
            textAlign: reverse ? "right" : "left",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3
              style={{
                color: "#FFF",
                fontSize: "22px",
                fontStyle: "normal",
                fontWeight: "600",
                lineHeight: "normal",
              }}
            >
              {personName}
            </h3>
            <p
              style={{
                color: "#FFF",
                fontSize: "18px",
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: "normal",
              }}
            >
              {designation}
            </p>
          </div>
          <Image
            src={logo}
            alt={personName}
            height={40}
            width={150}
            style={{
              maxWidth: "150px",
              objectFit: "contain",
              objectPosition: "left",
            }}
          />
        </div>
        <p
          style={{
            color: "#FFF",
            fontSize: "16px",
            fontWeight: "200",
            lineHeight: "normal",
            marginTop: "16px",
            textAlign: "justify",
          }}
        >
          {props.children ? props.children : text}
        </p>
      </div>
    </div>
  );
}

export default Testimonials;
export { Tile };
