import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import BookMeetingBtn from "./BookMeetingBtn";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
} from "react-accessible-accordion";

const FaqContent = [
  {
    title: "1. Certopus makes your certificates tamper-resistant",
    desc: ` We use industry standard protocols like IPFS and hashing algorithm HMAC-SHA256 to ensure that your certificates are tamper-resistant.`,
    expand: "a",
    color: "#AB5762",
  },
  {
    title: "2. Certopus helps you to generate high quality certificates",
    desc: ` Certopus powers you to generate high-quality vectorised certificates in pdf format, ensuring that your certificates look highly professional.`,
    expand: "b",
    color: "#3D2F5D",
  },
  {
    title: "3. Gives a boost to your business",
    desc: ` You save time and money by generating certificates in bulk and delivering them in very minimal time , which can increase your company's productivity.`,
    expand: "c",
    color: "#5D2F2F",
  },
  {
    title: "4. Gives a boost to your business",
    desc: ` You save time and money by generating certificates in bulk and delivering them in very minimal time , which can increase your company's productivity.`,
    expand: "d",
    color: "#34585A",
  },
];

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "500" });

function Features(props) {
  const [active, setActive] = React.useState("a");
  return (
    <div className={styles.features}>
      <div
        className={styles.mainCard}
        style={{
          height: "500px",
          borderRadius: "16px",
          backgroundColor: FaqContent.find((v) => v.expand === active).color,
          transition: "background-color 0.3s ease-in-out",
        }}
      ></div>
      <div style={{ flex: "1", padding: "0 8px" }}>
        <Accordion
          preExpanded={["a"]}
          allowZeroExpanded
          onChange={(v) => {
            if (v.length === 0) {
              setActive("a");
            } else {
              setActive(v[0]);
            }
          }}
        >
          {FaqContent.map((item, i) => (
            <AccordionItem
              className="card"
              style={{
                backgroundColor: item.color,
                color: "white",
                borderRadius: "16px",
                marginBottom: i !== FaqContent.length - 1 ? "8px" : "0px",
              }}
              key={i}
              uuid={item.expand}
              data-aos="fade-left"
            >
              <AccordionItemHeading className={"card-header"}>
                <AccordionItemButton>
                  <h5>
                    <button
                      className={
                        playfairDisplay.className + " " + styles.accordianHeader
                      }
                    >
                      {item.title}
                    </button>{" "}
                  </h5>
                </AccordionItemButton>
              </AccordionItemHeading>
              {/* Accordion Heading */}
              <AccordionItemPanel className="card-body fadeInUp">
                <p style={{
                  fontWeight: "300",
                  fontSize: "16px",
                }}>{item.desc}</p>
                <Link
                  href="https://cal.com/vraj-certopus/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                 
                >
                  <p
                    style={{
                      height: "20px",
                      color: "white",
                      marginTop: "20px",
                      textAlign: "right",
                      display: "inline-block",
                      fontSize: "16px",
                    }}
                    data-aos="fade-up"
                  >
                    Book a Demo
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="16"
                      viewBox="0 0 25 16"
                      fill="none"
                      style={{ marginLeft: "8px", width: "20px" }}
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M-0.000267029 8C-0.000267029 8.23571 0.0933685 8.46177 0.260044 8.62845C0.42672 8.79513 0.652781 8.88876 0.888496 8.88876L21.8509 8.88876L16.257 14.4809C16.1744 14.5635 16.1088 14.6616 16.0641 14.7696C16.0194 14.8775 15.9964 14.9933 15.9964 15.1101C15.9964 15.227 16.0194 15.3427 16.0641 15.4507C16.1088 15.5586 16.1744 15.6567 16.257 15.7394C16.3396 15.822 16.4377 15.8875 16.5457 15.9323C16.6537 15.977 16.7694 16 16.8863 16C17.0031 16 17.1188 15.977 17.2268 15.9323C17.3348 15.8875 17.4329 15.822 17.5155 15.7394L24.6256 8.62925C24.7084 8.54669 24.774 8.44861 24.8189 8.34063C24.8637 8.23266 24.8867 8.1169 24.8867 8C24.8867 7.8831 24.8637 7.76734 24.8189 7.65937C24.774 7.55139 24.7084 7.45331 24.6256 7.37076L17.5155 0.260641C17.4329 0.178007 17.3348 0.112458 17.2268 0.0677376C17.1188 0.0230169 17.0031 0 16.8863 0C16.7694 0 16.6537 0.0230169 16.5457 0.0677376C16.4377 0.112458 16.3396 0.178007 16.257 0.260641C16.1744 0.343275 16.1088 0.441375 16.0641 0.549341C16.0194 0.657308 15.9964 0.773025 15.9964 0.889886C15.9964 1.00675 16.0194 1.12247 16.0641 1.23043C16.1088 1.3384 16.1744 1.4365 16.257 1.51913L21.8509 7.11124L0.888496 7.11124C0.652781 7.11124 0.42672 7.20487 0.260044 7.37155C0.0933685 7.53822 -0.000267029 7.76429 -0.000267029 8Z"
                        fill="white"
                      />
                    </svg>
                  </p>
                </Link>
              </AccordionItemPanel>
              {/* Accordion Body Content */}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

export default Features;
