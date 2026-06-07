import React from "react";
import styles from "../../styles/wallet.module.sass";

export default function ProfileCustom(props) {
  const shareData = {
    title: "Certopus",
    text: "Share your certificates",
    url: props.data.hasOwnProperty("details") ? props.data.details.id : "",
  };

  const socialMediaLinks = [
    props.data.details?.socials?.portfolio ?? "",
    props.data.details?.socials?.linkedIn ?? "",
    props.data.details?.socials?.twitter ?? "",
    props.data.details?.socials?.facebook ?? "",
  ];

  //icons8
  const socialMediaIcons = [
    "https://img.icons8.com/ios-filled/50/ffffff/domain.png",
    "https://img.icons8.com/ios-filled/50/ffffff/linkedin.png",
    "https://img.icons8.com/ios-filled/50/ffffff/twitter.png",
    "https://img.icons8.com/ios-filled/50/ffffff/facebook.png",
  ];

  return (
    <div className={styles.Back}>
      <img
        src={
          props.data.hasOwnProperty("details") == false
            ? "/images/background.png"
            : props.data.details.background
        }
        alt="profile banner"
        style={{
          width: "100%",
          height: "175px",
          zIndex: "1",
          objectFit: "cover",
        }}
      />
      <div
        className={styles.Profile}
        style={{
          width: "130px",
          height: "130px",
          borderRadius: "12px",
          marginLeft: "48px",
          marginTop: "-90px",
          background: "white",
          zIndex: "999",
          position: "absolute",
        }}
      >
        <img
          src={
            props.data.hasOwnProperty("details") == false
              ? `https://api.dicebear.com/7.x/initials/svg?seed=${
                  props?.data?.details?.photo || "UW"
                }`
              : props.data.details.photo
          }
          alt="Profile Pic"
          style={{
            width: "130px",
            height: "130px",
            borderRadius: "12px",
            padding: "5px",
            objectFit: "cover",
          }}
        />
      </div>
      <div
        style={{
          display: socialMediaLinks.join("") === "" ? "none" : "flex",
          flexDirection: "row",
          marginTop: "-50px",
          float: "right",
          cursor: "pointer",
          marginRight: "75px",
          position: "relative",
          padding: "10px",
          justifyItems: "center",
          background: "rgba(158, 158, 158, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(10px)",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        {socialMediaLinks.map((link) => {
          if (link !== "") {
            return (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                style={{
                  position: "relative",
                  marginLeft: "10px",
                  marginRight: "10px",
                }}
              >
                <img
                  alt="svgImg"
                  src={socialMediaIcons[socialMediaLinks.indexOf(link)]}
                  style={{ width: "20px", height: "20px" }}
                />
              </a>
            );
          }
        })}
      </div>

      <div
        className={styles.MainShare}
        style={{
          display: "flex",
          flexDirection: "row-reverse",
          marginTop: "-50px",
          float: "right",
          cursor: "pointer",
          marginRight: "25px",
          position: "relative",
          padding: "10px",
          justifyItems: "center",
          background: "rgba(158, 158, 158, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(10px)",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        <button
          onClick={() => {
            navigator.share(shareData);
          }}
        >
          <img
            alt="svgImg"
            src="/images/share.png"
            style={
              {
                // width: "3vh",
                // height: "3vh",
                // position:"relative",
                // zIndex:"99"
              }
            }
          />
        </button>
      </div>
    </div>
  );
}
