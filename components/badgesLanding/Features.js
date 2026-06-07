import React from "react";
import styles from '../../styles/Badges.module.sass';
import RiveFeature2 from "./RiveFeature2";
import RiveFeature1 from "./RiveFeature1";
import RiveFeature4 from "./RiveFeature4";
import RiveFeature3 from "./RiveFeature3";

function Features() {
  return (
    <div className={styles.benefit}
      style={{
        display: "flex",
        marginTop: "80px",
        marginLeft: "80px",
        marginRight: "80px",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex"}} className={styles.features}>
        <div style={{ margin: "90px 0", flex: "2" }} className={styles.featureContent}>
          <h3
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "700",
              fontSize: "32px",
              lineHeight: "40px",
              color: "#1F1F26",
            }}
          >
            Badge Designer
          </h3>
          <p
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
              textAlign: "justify",
              color: "#545454",
              marginTop: "16px",
            }}
          >
            Looking for an easy way to design digital badges? Certopus offers a
            best-in-class badge designer that can help you create
            professional-looking badges in no time. With one of the largest
            collections of badge templates available, Certopus makes it easy to
            get started with digital badges. Whether you need badges for your
            online course, certification program, or corporate training,
            Certopus has the tools you need to create the perfect design. So why
            wait? Sign up today and start designing your own digital badges with
            Certopus!
          </p>
        </div>
        {/* <img
          style={{ marginRight: "90px" , objectFit:'contain'}}
          src="/images/badgeLanding/ill1.png"
          alt="feature"
          className={styles.featureImage}
        /> */}
        <RiveFeature1/>
      
       
       
        
      </div>
      <div style={{ display: "flex", flexDirection:"row-reverse" }} className={styles.features}>
        <div style={{ margin: "90px 0", flex: "2" }} className={styles.featureContent}>
          <h3
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "700",
              fontSize: "32px",
              lineHeight: "40px",
              color: "#1F1F26",
            }}
          >
            Whitelabelling
          </h3>
          <p
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
              textAlign: "justify",
              color: "#545454",
              marginTop: "16px",
            }}
          >
            Are you looking to build a strong brand value with digital badges?
            Certopus offers premium whitelabelling options, such as CNAME and
            branding modules, that can help you create a seamless white label
            experience. With our whitelabelled pages, your digital badges will
            look professional, helping you to build credibility and trust with
            your audience. Certopus makes it easy to customize your digital
            badges to match your brand identity.
          </p>
        </div>
        {/* <img
          style={{ marginLeft: "90px",objectFit:'contain' }}
          src="/images/badgeLanding/ill1.png"
          alt="feature"
          className={styles.featureImage}
        /> */}
        
          
            <RiveFeature2 />
          
        
      </div>
      <div style={{ display: "flex" }} className={styles.features}>
        <div style={{ margin: "90px 0", flex: "2" }} className={styles.featureContent}>
          <h3
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "700",
              fontSize: "32px",
              lineHeight: "40px",
              color: "#1F1F26",
            }}
          >
            Open Badges Compliant
          </h3>
          <p
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
              textAlign: "justify",
              color: "#545454",
              marginTop: "16px",
            }}
          >
            Certopus is a digital badge platform that is fully compliant with
            Open Badges standard v2.0. This means that when you issue digital
            badges using Certopus, they are not just images but contain
            important metadata that makes them globally verifiable. With
            Certopus, you can create digital badges that are recognized and
            trusted by institutions and employers around the world. Certopus to
            help you create digital badges that are compliant with industry
            standards and recognized for their quality and authenticity.
          </p>
        </div>
        {/* <img
          style={{ marginRight: "90px", objectFit:'contain' }}
          src="/images/badgeLanding/ill1.png"
          alt="feature"
          className={styles.featureImage}
        /> */}
        <RiveFeature3 />
      </div>
      <div style={{ display: "flex", flexDirection:"row-reverse"}} className={styles.features}>
        <div style={{ margin: "90px 0", flex: "2" }} className={styles.featureContent}>
          <h3
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "700",
              fontSize: "32px",
              lineHeight: "40px",
              color: "#1F1F26",
            }}
          >
            LinkedIn Sharing
          </h3>
          <p
            style={{
              fontFamily: "Source Sans Pro",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
              textAlign: "justify",
              color: "#545454",
              marginTop: "16px",
            }}
          >
            Certopus offers options to connect your credentials with your
            LinkedIn company page, so when your recipients share their
            credentials on LinkedIn, it will automatically tag your company page
            for additional visibility. This not only helps you to increase your
            brand awareness but also works as a high-converting lead magnet for
            your business. With Certopus, you can leverage the power of digital
            badges to enhance your LinkedIn presence and attract potential
            customers / students to your business.
          </p>
        </div>
        {/* <img
          style={{ marginLeft: "90px" , objectFit:'contain'}}
          src="/images/badgeLanding/Group.png"
          alt="feature"
          className={styles.featureImage}
        /> */}
        <RiveFeature4/>
      </div>
    </div>
  );
}

export default Features;