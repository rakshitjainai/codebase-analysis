import React from "react";
import HeaderLanding from "../components/header/landing/HeaderLanding";
import FooterSeven from "../components/footer/FooterSeven";
import CopyRightFive from "../components/footer/CopyRightFive";
import styles from "../styles/Sample.module.sass";
import Head from "next/head";
import SampleImage from "../components/sample/sampleImage";

function Sample() {
  return (
    <div>
      <Head>
        <title>Samples | Certopus</title>
        <meta
          name="description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates / credentials right from your fingertips."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta name="robots" content="index,follow" />
        <meta
          property="og:title"
          content="Design and Deliver Verifiable Certificates | Certopus"
        />
        <meta
          property="keywords"
          content="Certopus, smart certificate, smart certificates, certificate software, design certificate, verifiable certificate, verifiable certificates, design certificate online, certificate designer, certificate templates, certificate template design, online certificate maker, certificate editor online, certificates design, design a certificate, accredible alternatives, credly alternatives, sertifier alternatives, certificate generator, generate certificate, crypto certificate, create certificate, create free certificate, free certificate, free certificate tool, certificate design tool"
        />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/certotest/webiste-thumbnail_9Ce9Jq2zC.png"
        />
        <meta
          property="og:description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates / credentials right from your fingertips."
        />
        <meta
          property="og:site_name"
          content="Design and Deliver Verifiable Certificates | Certopus"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:image"
          content="https://ik.imagekit.io/certotest/webiste-thumbnail_9Ce9Jq2zC.png"
        />
        <meta property="twitter:creator" content="@certopus" />
        <meta
          property="twitter:title"
          content="Design and Deliver Verifiable Certificates | Certopus"
        />
        <meta
          property="twitter:description"
          content="Certopus is the most trusted digital credentials platform to design, generate, store and send verifiable certificates / credentials right from your fingertips."
        />
        <link rel="canonical" href="https://certopus.com"></link>
      </Head>
      <HeaderLanding />
      <div
        className={styles.sampleHero}
        style={{
          width: "100%",
          backgroundColor: "#EAEAEA",
          display: "flex",
          marginTop: "150px",
          padding: "35px",
          justifyContent: "space-around",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontWeight: "700",
              fontSize: "40px",
              color: "#37352F",
              lineHeight: "50px",
              letterSpacing: "4%",
            }}
          >
            View Our Sample <br />
            Certificates.
          </div>

          <div
            style={{
              fontWeight: "600",
              fontSize: "24px",
              color: "#37352F",
              paddingTop: "20px",
              lineHeight: "30px",
              letterSpacing: "4%",
            }}
          >
            View some of our samples and create your own <br />
            certificate in just a few minutes
          </div>
        </div>
        <img
          src="/images/dashboardImageSample.png"
          alt="Dashboard Image"
          style={{ height: "200px", objectFit: "contain" }}
        />
        {/* <img src="/images/design.png" alt="circle and sqaure" style={{height:"190px", position:"absolute",}} /> */}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "50px",
        }}
      >
        <div className={styles.mainContainer} style={{ display: "flex", flexDirection: "column",marginRight:"30px"}}>
          <SampleImage number={1}/>
          <SampleImage number={2}/>
          <SampleImage number={3}/>
          <SampleImage number={4}/>
        </div>
        <div style={{ display: "flex", flexDirection: "column",}}>
        <SampleImage number={5}/>
        <SampleImage number={6}/>
        <SampleImage number={7}/>
        <SampleImage number={8}/>
        </div>
        <div className={styles.mainContainer2} style={{ display: "flex", flexDirection: "column", marginLeft:"30px" }}>
        <SampleImage number={9}/>
        <SampleImage number={10}/>
        <SampleImage number={11}/>
        <SampleImage number={12}/>
        </div>
      </div>
      <footer className="theme-footer-seven mt-120 md-mt-100">
        <div className="lg-container">
          <div className="container">
            <FooterSeven />
          </div>

          <div className="container">
            <div className="bottom-footer">
              <CopyRightFive />
            </div>
          </div>
        </div>
        {/* /.lg-container */}
      </footer>
    </div>
  );
}

export default Sample;
