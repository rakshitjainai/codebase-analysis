import React from "react";
import Link from 'next/link';
import Tilt from "react-parallax-tilt";


const FeaturesContent = [
  {
    bgColor: "#FFEBDB",
    icon: "200",
    title: "Professional Templates",
    desc: `Get access to the professionally designed certificate templates.`,
    dataDealy: "0",
  },
  {
    bgColor: "#E0F8F8",
    icon: "202",
    title: "Variable Support",
    desc: `You can place variables in the certificate for bulk generation.`,
    dataDealy: "100",
  },
  {
    bgColor: "#F7EDFF",
    icon: "201",
    title: "User Friendly",
    desc: `Designing made simple, no prior knowledge required.`,
    dataDealy: "200",
  },
];

const FancyFeatureTen = () => {
  return (
    <div className="row justify-content-center mt-35 md-mt-20">
      {FeaturesContent.map((val, i) => (
        <div
          className="col-lg-4 col-md-6"
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay={val.dataDealy}
          key={i}
        >
          <Tilt>
            <div className="block-style-fifteen mt-40">
              <div
                className="icon d-flex align-items-center justify-content-center"
                style={{ background: val.bgColor }}
              >
                <img src={`images/icon/${val.icon}.svg`} alt="icon" />
              </div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
              <Link legacyBehavior href="https://app.certopus.com">
                <a className="mt-30">
                  {" "}
                  <img src="images/icon/69.svg" alt="icon" />
                </a>
              </Link>
            </div>
          </Tilt>
          {/* /.block-style-ten */}
        </div>
      ))}
    </div>
  );
};

export default FancyFeatureTen;
