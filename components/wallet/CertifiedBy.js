import React from "react";
import styles from "../../styles/wallet.module.sass";

export default function CertifiedBy(props) {
  return (
    <div
      className={styles.IndiCertified}
      style={{
        fontSize: "16px",
        textAlign: "right",
        marginRight: "25px",
        // marginTop: "-490px",
        marginTop: "-20px",
        float: "right",
        color: "#6B7277",
        fontFamily: "source sans pro",
        fontWeight: "600",
        position: "relative",
      

        // marginBottom: "10px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "row-reverse" }}>
        <img
          style={{
            height: "50px",
            maxWidth: "160px",
            objectFit: "contain",
          }}
          src={props.logos}
          alt="Logo"
        ></img>
      </div>
    </div>
  );
}
