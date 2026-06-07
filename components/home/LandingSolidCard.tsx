import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import Image from "next/image";

const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "500" });

interface LandingSolidCardProps {
  image?: React.ReactNode;
  title: string;
  subtitle?: string;
  button: string;
  backgroundColor: string;
  index?: number;
  subStyle?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
  imgClass?: string;
  style?: React.CSSProperties;
  hideLine?: boolean;
  children?: React.ReactNode;
  link?: string; // Dynamic link passed as a prop
  icon?: JSX.Element;
}

const LandingSolidCard: React.FC<LandingSolidCardProps> = ({
  image,
  title,
  subtitle,
  button,
  backgroundColor,
  index,
  subStyle,
  imgStyle,
  imgClass,
  style,
  hideLine,
  children,
  link, // Accept link as a prop
  icon,
}) => {
  const cardStyle: React.CSSProperties = {
    height: "360px",
    minHeight: "360px",
    backgroundColor: backgroundColor,
    overflow: "hidden",
    display: "flex",
    margin: "8px",
    flex: "1",
    borderRadius: "16px",
    flexDirection: "column",
    position: "relative",
    ...style,
  };

  const imageStyle: React.CSSProperties = imgStyle || {
    maxWidth: "48%",
    height: "auto",
    maxHeight: "80%",
    objectFit: "cover",
    position: "absolute",
    right: "0",
    bottom: "0",
    mixBlendMode: "luminosity",
  };

  const contentStyle: React.CSSProperties = {
    padding: "32px",
    paddingRight: "0",
    flex: "1",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "26px",
    fontWeight: "500",
    color: "#fff",
    margin: "0",
    width: "100%",
    display: "flex",
    alignItems: "center",
  };

  const subtitleStyle: React.CSSProperties = subStyle || {
    fontSize: "18px",
    color: "white",
    margin: "0",
    maxWidth: "50%",
    fontWeight: "300",
  };

  const buttonStyle: React.CSSProperties = {
    height: "40px",
    color: "white",
    display: "flex",
    alignItems: "center",
  };

  return (
    <div style={cardStyle} className="relative">
      {image && (
        <Image
          width={400}
          height={400}
          className={imgClass}
          src={typeof image === "string" ? image : ""}
          alt={title}
          style={imageStyle}
        />
      )}
      <div style={contentStyle}>
        <h2
          className={`${playfairDisplay.className} text-2xl font-semibold text-white`}
          style={titleStyle}
          data-aos="fade-up"
          data-aos-once="true"
          data-aos-delay={300 * ((index || 0) + 1)}
        >
          {title}
          {!hideLine && (
            <span
              data-aos="fade-left"
              key={title + index}
              data-aos-delay={300 * ((index || 0) + 1)}
              style={{
                flex: "1",
                height: "1px",
                backgroundColor: "rgba(255, 255, 255, 0.50)",
                marginLeft: "12px",
              }}
            />
          )}
        </h2>
        {children ? (
          children
        ) : (
          <p
            style={subtitleStyle}
            data-aos="fade-up"
            data-aos-once="true"
            data-aos-delay={600 * ((index || 0) + 1)}
          >
            {subtitle}
          </p>
        )}
        {link && (
          <Link href={link} target="_blank" rel="noopener noreferrer">
            <p
              style={buttonStyle}
              data-aos="fade-up"
              data-aos-delay={300 * ((index || 0) + 1)}
            >
              {button}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="16"
                viewBox="0 0 25 16"
                fill="none"
                className="ml-2"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M-0.000267029 8C-0.000267029 8.23571 0.0933685 8.46177 0.260044 8.62845C0.42672 8.79513 0.652781 8.88876 0.888496 8.88876L21.8509 8.88876L16.257 14.4809C16.1744 14.5635 16.1088 14.6616 16.0641 14.7696C16.0194 14.8775 15.9964 14.9933 15.9964 15.1101C15.9964 15.227 16.0194 15.3427 16.0641 15.4507C16.1088 15.5586 16.1744 15.6567 16.257 15.7394C16.3396 15.822 16.4377 15.8875 16.5457 15.9323C16.6537 15.977 16.7694 16 16.8863 16C17.0031 16 17.1188 15.977 17.2268 15.9323C17.3348 15.8875 17.4329 15.822 17.5155 15.7394L24.6256 8.62925C24.7084 8.54669 24.774 8.44861 24.8189 8.34063C24.8637 8.23266 24.8867 8.1169 24.8867 8C24.8867 7.8831 24.8637 7.76734 24.8189 7.65937C24.774 7.55139 24.7084 7.45331 24.6256 7.37076L17.5155 0.260641C17.4329 0.178007 17.3348 0.112458 17.2268 0.0677376C17.1188 0.0230169 17.0031 0 16.8863 0C16.7694 0 16.6537 0.0230169 16.5457 0.0677376C16.4377 0.112458 16.3396 0.178007 16.257 0.260641C16.1744 0.343275 16.1088 0.441375 16.0641 0.549341C16.0194 0.657308 15.9964 0.773025 15.9964 0.889886C15.9964 1.00675 16.0194 1.12247 16.0641 1.23043C16.1088 1.3384 16.1744 1.4365 16.257 1.51913L21.8509 7.11124L0.888496 7.11124C0.652781 7.11124 0.42672 7.20487 0.260044 7.37155C0.0933685 7.53822 -0.000267029 7.76429 -0.000267029 8Z"
                  fill="white"
                />
              </svg>
            </p>
          </Link>
        )}
      </div>

      {icon && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "16px",
            transform: "translateY(-50%)",
            zIndex: 1,
          }}
        >
          <div
            style={{
              mixBlendMode: "luminosity",
            }}
          >
            {icon}
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingSolidCard;
