import React from "react";
import styles from "../../styles/Home.module.sass";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CountUp from "react-countup";
import constants from "../../elements/constants";
import { useTranslation } from "next-i18next";


const LogoSlider = [
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
  {
    title: "Users love Certopus on G2",
    img: "https://www.g2.com/shared-assets/product-badges/users-love-us.svg",
    url: "https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge",
  },
];

function SocialProof(props) {
  // useEffect(() => {
  //   (function (a, b, c, d) {
  //     fetch("https://www.g2.com/products/certopus/rating_schema.json")
  //       .then((e) => e.json())
  //       .then((f) => {
  //         c = a.createElement(b);
  //         c.type = "application/ld+json";
  //         c.text = JSON.stringify(f);
  //         d = a.getElementsByTagName(b)[0];
  //         d.parentNode.insertBefore(c, d);
  //       });
  //   })(document, "script");
  // }, []);
  const settings = {
    dots: false,
    fade: false,
    arrow: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    variableWidth: true,
    lazyLoad: "ondemand",
    margin: 0,
  };
  const { t } = useTranslation(["home"]);

  return (
    <div className={styles.socialProof}>
      <div className={styles.row}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            marginRight: "16px",
            alignItems: "center",
          }}
        >
          <a
            href="https://www.g2.com/products/certopus/reviews?utm_source=review-widget"
            title="Read reviews of Certopus on G2"
          >
            <img
              className="full-width"
              style={{ maxWidth: "100%", width: "120px", height: "auto" }}
              alt="Read Certopus reviews on G2"
              src="https://www.g2.com/products/certopus/widgets/stars?color=white&amp;type=read"
              width="120"
              height="75"
            />
          </a>
          <a href="https://www.capterra.com/reviews/266415/Certopus?utm_source=vendor&utm_medium=badge&utm_campaign=capterra_reviews_badge">
            <img
              border="0"
              src="https://assets.capterra.com/badge/0a3b9e6a0e389044dcaca576b43b5332.svg?v=2216374&p=266415"
              width="120"
              height="75"
            />
          </a>
        </div>
        <div
          className={styles.hideM}
          style={{
            width: "1px",
            height: "50px",
            backgroundColor: "black",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <a
            title="High Performer Winter 2024"
            href="https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge"
          >
            <img
              style={{ width: "100px" }}
              alt="High Performer Winter 2024"
              src="https://images.g2crowd.com/uploads/report_medal/image/1004595/medal.svg"
            />
          </a>
          <a
            title="Users love Certopus on G2"
            href="https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge"
          >
            <img
              style={{ width: "125px" }}
              alt="Users love Certopus on G2"
              src="https://www.g2.com/shared-assets/product-badges/users-love-us.svg"
            />
          </a>
          <a
            title="Users most likely to recommend Certopus on G2"
            href="https://www.g2.com/products/certopus/reviews?utm_source=rewards-badge"
          >
            <img
              style={{ width: "100px" }}
              alt="Users most likely to recommend Certopus on G2"
              src="https://images.g2crowd.com/uploads/report_medal/image/1004637/medal.svg"
            />
          </a>
        </div>
        <div
          className={styles.hideM}
          style={{
            width: "1px",
            height: "50px",
            backgroundColor: "black",
          }}
        ></div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <h3
              style={{
                color: "#FF6E30",
                fontSize: "34px",
                fontWeight: "700",
                minWidth: "90px",
                textAlign: "center",
              }}
            >
              <CountUp
                end={constants.organisations}
                duration={1.5}
                enableScrollSpy
                scrollSpyOnce
              >
                {({ countUpRef }) => <span ref={countUpRef} style={{margin: 0}}/>}
              </CountUp>
              +
            </h3>
            <p
              style={{
                color: "#231F20",
                fontSize: "16px",
                maxWidth: "300px",
                lineHeight: "18px",
              }}
            >
              {t("proofOne")}
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginTop: "16px",
              justifyContent: "space-between",
            }}
          >
            <h3
              style={{
                color: "#FF6E30",
                fontSize: "34px",
                fontWeight: "700",
                minWidth: "90px",
                textAlign: "center",
              }}
            >
              <CountUp
                end={constants.countries}
                duration={1.5}
                enableScrollSpy
                scrollSpyOnce
              >
                {({ countUpRef }) => <span ref={countUpRef} style={{margin: 0}}/>}
              </CountUp>
              +
            </h3>
            <p
              style={{
                color: "#231F20",
                fontSize: "16px",
                maxWidth: "300px",
                lineHeight: "18px",
              }}
            >
              {t("proofTwo")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(SocialProof);
