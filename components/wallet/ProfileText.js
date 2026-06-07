import Link from "next/link";
import React from "react";
import styles from "../../styles/wallet.module.sass";

export default function ProfileText(props) {
  var issued = [];
  for (var i = 0; i < props.data.certificates.length; i++) {
    issued.push(props.data.certificates[i].orgName);
  }
  var uniqueIssue = [...new Set(issued)];

  return (
    <div>
      <span
        className="skills"
        style={{
          fontSize: "12px",
          color: "#2C353D",
          fontWeight: "500",
          marginLeft: "200px",
          marginTop: "8px",
          fontFamily: "source sans pro",
        }}
      >
        <span>
          {props.data.hasOwnProperty("details") == false
            ? ""
            : props.data.details.skills == ""
            ? ""
            : props.data.details?.skills?.join(" | ")}
        </span>
      </span>

      <div
        className={styles.Name}
        style={{
          fontWeight: "bold",
          color: "#2C353D",
          marginTop:
            props.data.hasOwnProperty("details") == false ||
            props.data.details.skills == ""
              ? "2%"
              : "4%",
          marginLeft: "48px",
          fontSize: "26px",
          position: "relative",
          fontFamily: "source sans pro",
        }}
      >
        <span>
          {props.data.hasOwnProperty("details") == false
            ? "Unclaimed Wallet"
            : props.data.details.name}
        </span>
      </div>

      {props.data.hasOwnProperty("details") == false ? (
        <Link legacyBehavior href="https://wallet.certopus.com">
          <a
            className={styles.Signup}
            style={{
              fontWeight: "400",
              marginLeft: "48px",
              fontSize: "16px",
              color: "blue",

              textDecoration: "underline",
            }}
          >
            Sign up to claim your wallet
          </a>
        </Link>
      ) : (
        <></>
      )}
      <div
        className={styles.Credentials}
        style={{
          fontWeight: "400",
          marginLeft: "48px",
          fontSize: "16px",
          position: "relative",
          color: "#61686E",
        }}
      >
        <span>
          {props.isCustom
            ? props.data.certificates.filter(
                (certi) => certi.orgName === props.org.name
              ).length
            : props.data.certificates.length}
          {props.data.certificates.length == 1
            ? " Certificate"
            : " Certificates"}{" "}
          |{" "}
          {props.isCustom
            ? props.data.certificates.filter(
                (certi) => certi.orgName === props.org.name
              ).length != 0
              ? "1 Issuer"
              : "0 Issuers"
            : uniqueIssue.length}
          {props.isCustom
            ? " "
            : uniqueIssue.length == 1
            ? " Issuer"
            : " Issuers"}
        </span>
      </div>
      <div
        className={styles.About}
        style={{
          fontWeight: "bold",
          color: "#2C353D",
          // marginTop: "%",
          fontFamily: "source sans pro",
          fontSize: "20px",
          position: "relative",
        }}
      >
        <span
          className={styles.AboutText}
          style={{
            marginLeft: "48px",
          }}
        >
          {props.data.hasOwnProperty("details") == false
            ? ""
            : props.data.details.bio == ""
            ? ""
            : "About"}
        </span>

        <div
          className={styles.Bio}
          style={{
            fontWeight: "400",
            color: "#61686E",
            fontFamily: "source sans pro",
            marginTop: "-4px",
            fontSize: "16px",
            marginLeft: "48px",
            whiteSpace: "pre-line",
            lineHeight: "1",
          }}
        >
          {props.data.hasOwnProperty("details") == false
            ? ""
            : props.data.details.bio == ""
            ? ""
            : props.data.details.bio}
        </div>
        <hr
          className={styles.Line}
          style={{
            position: "relative",
            // marginTop: "-6.5%",
            width: "100vw",
            backgroundColor: "#9e9e9e",
            opacity: "70%",
          }}
        />
      </div>
    </div>
  );
}
