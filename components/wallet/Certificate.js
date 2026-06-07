import React from "react";
import styles from "../../styles/wallet.module.sass";

const bucketUrl = process.env.NEXT_PUBLIC_BUCKET.includes("certopus.")
  ? "https://d1zpw5mq5bnzyn.cloudfront.net/"
  : process.env.NEXT_PUBLIC_BUCKET;

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export default function Certificate(props) {
  var timestamp = new Date(props.certiDetails.on).toDateString();
  var date = JSON.stringify(timestamp).slice(4, 16);

  const shareData = {
    title: "Certopus",
    text: "Share your certificates",
    url: "../c/" + props.certiDetails.id,
  };

  return (
    <div
      className={styles.certificates}
      style={{
        marginTop: "30px",
        marginLeft: "15px",
        marginRight: "15px",
        display: "flex",
      }}
    >
      <div
        className="singleCerti"
        style={{
          flexDirection: "column",
          padding: "20px",
          height: "270px",
          width: "230px",
          borderRadius: "7px",

          boxShadow: "0px 4px 12px rgba(44, 53, 61, 0.15)",
        }}
      >
        <div
          className={styles.Certificate}
          style={{
            padding: "15px",
            width: "230px",
            height: "160px",
            marginLeft: "-20px",
            marginTop: "-20px",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
          }}
        ></div>
        <div
          style={{
            padding: "15px",
            width: "230px",
            height: "160px",
            marginLeft: "-20px",
            marginTop: "-20px",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          {props.certiDetails.expired ? (
            <div
              style={{
                position: "absolute",
                fontSize: "10px",
                color: "#FEF4F4",

                height: 0,
                borderBottom: "10px solid #F02727",
                borderLeft: "10px solid transparent",
                borderRight: "10px solid transparent",
                transform: "rotateY(0deg) rotate(47deg)",
                marginLeft: "164px",
                marginBottom: "108px",
                boxShadow: "0px 4px 12px rgba(44, 53, 61, 0.15)",
              }}
            >
              <div style={{ marginTop: "-10px" }}>
                <span
                  style={{
                    margin: "10px",
                    fontWeight: "600",
                    letterSpacing: "1px",
                  }}
                >
                  Expired
                </span>
              </div>
            </div>
          ) : (
            ""
          )}
          {props.certiDetails.type !== "badge" && (
            <img
              src={bucketUrl + "images/" + props.certiDetails.id + ".jpeg"}
              alt="CertificateImage"
              style={{
                objectFit: "contain",
                width: "230px",
                height: "120px",
                borderRadius: "6px",
              }}
            />
          )}
          {props.certiDetails.type !== "certificate" && (
            //TODO: use cdn in future
            <img
              src={ baseUrl + "obi/generate_baked_badge/" + props.certiDetails.id}
              alt="BadgeImage"
              loading="lazy"
              style={{
                objectFit: "contain",
                width: props.certiDetails.type === "both" ? "50px" : "230px",
                height: props.certiDetails.type === "both" ? "50px" : "120px",
                borderRadius: "6px",
                position: "absolute",
                right: props.certiDetails.type === "both" ? "20px" : null,
                bottom: props.certiDetails.type === "both" ? "20px" : null,
              }}
            />
          )}
        </div>

        <div style={{}}>
          {props.certiDetails.status == "unverified" ? (
            <div
              className="verified"
              style={{
                borderRadius: "12px",
                width: "70%",
                height: "25px",
                marginTop: "-30px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                // backdropFilter: "blur(10px)",
                borderRadius: "30px",
                // padding: "1px",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  margin: "auto",
                  textAlign: "center",
                  color: "black",
                  fontWeight: "500",
                  fontFamily: "source sans pro",
                  marginLeft: "23px",
                }}
              ></span>
            </div>
          ) : (
            <div
              className={styles.verified}
              style={{
                borderRadius: "12px",
                marginLeft: "-10px",
                width: "fit-content",
                maxWidth: "70%",
                height: "25px",
                marginTop: "-30px",
                // background: "#F9F0F0",
                boxShadow: "4px 4px 12px rgba(44, 53, 61, 0.2)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(10px)",
                borderRadius: "30px",
                zIndex: "999",
                position: "relative",
                // padding: "1px",
              }}
            >
              <div className="verifyIcon" style={{ display: "flex" }}>
                <img
                  src="/images/logo/va.png"
                  alt="tickIcon"
                  style={{
                    width: "17px",
                    height: "17px",
                    // margin: "auto",
                    marginTop: "3px",
                    marginLeft: "7px",
                  }}
                />
                <span
                  style={{
                    fontSize: "14px",
                    margin: "auto",
                    marginLeft: "7px",
                    marginTop: "-4px",
                    color: "black",
                    fontWeight: "500",
                    // marginRight: "40px",
                    marginRight: "10px",
                    fontFamily: "source sans pro",
                  }}
                >
                  {props.certiDetails.orgName}
                </span>
              </div>
            </div>
          )}

          <div
            className="date"
            style={{
              marginTop: "5px",
              color: "black",
            }}
          >
            <div
              className={styles.certificateCardTitle}
            >
              {props.certiDetails.title}
            </div>
            <div style={{ display: "flex" }}>
              <img
                src="https://img.icons8.com/material-outlined/24/null/calendar--v1.png"
                alt="calendarIcon"
                style={{ height: "20px", width: "20px" }}
              />
              <span
                style={{
                  fontSize: "12px",
                  marginTop: "-4px",
                  marginLeft: "5px",
                  fontFamily: "source sans pro",
                  fontWeight: "400",
                }}
              >
                {date}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <button
                className={styles.Share}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid #bed7f7",
                  // padding:"1px 10px",
                  width: "150px",
                  height: "28px",
                  color: "#347fd9",
                  borderRadius: "5px",
                  background: "#dee9fc",
                  fontFamily: "source sans pro",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginTop: "8px",
                }}
                onClick={() => {
                  navigator.share(shareData);
                }}
              >
                Share
              </button>
              <a href={"../c/" + props.certiDetails.id}>
                <button
                  className={styles.Send}
                  style={{
                    width: "30px",
                    height: "30px",
                    marginLeft: "6px",
                    borderRadius: "5px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "7px",
                  }}
                >
                  <img
                    src="https://img.icons8.com/windows/32/null/share-rounded.png"
                    alt="share-icon"
                    style={{
                      width: "23px",
                      height: "23px",
                      // marginLeft:"10px",
                      // marginTop:"7px",
                    }}
                  />
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
