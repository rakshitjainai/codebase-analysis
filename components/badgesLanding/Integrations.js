import React from "react";
import styles from "../../styles/Badges.module.sass";
import FireGradientWrapper from "../ui/fire-gradient-wrapper";

// Integration card data
const INTEGRATIONS = [
  {
    id: 1,
    name: "Zapier",
    logo: "/images/logo/logo-32.png",
    description:
      "Zapier is a platform that allows you to connect and automate various apps and services. You can create workflows called zaps that trigger actions based on events. Zapier supports over 5,000 apps and has a free plan and paid plans.",
  },
  {
    id: 2,
    name: "Pabbly",
    logo: "/images/logo/logo-34.png",
    description:
      "Pabbly is a platform that allows you to connect and automate various apps and services. You can create workflows called tasks that trigger actions based on events. Pabbly supports over 1000 apps and has a free plan and paid plans.",
  },
  {
    id: 3,
    name: "Integrately",
    logo: "/images/logo/integrately.png",
    description:
      "Integrately is a platform that allows you to connect and automate various apps and services. You can create workflows called integrations that trigger actions based on events. Integrately supports over 1000 apps and has a free plan and paid plans.",
  },
  {
    id: 4,
    name: "Make",
    logo: "/images/logo/make.png",
    description:
      "Make is a platform that allows you to connect and automate various apps and services. You can create workflows called scenarios that trigger actions based on events. Make supports over 1000 apps and has a free plan and paid plans.",
  },
];

// Reusable IntegrationCard component
const IntegrationCard = ({ name, logo, description }) => {
  const cardDecoration = {
    marginTop: "60px",
    background: "#FFFFFF",
    borderRadius: "14px",
    boxShadow: "3.63354px 3.63354px 21.8012px rgba(111, 111, 111, 0.1)",
  };

  const cardStyle = {
    flexDirection: "column",
    display: "flex",
    alignItems: "center",
    padding: "24px",
    width: "250px",
    height: "400px",
  };

  const headerContainerStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "35px",
  };

  const logoContainerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "14px 14px 0px 0px",
    backgroundColor: "#C0E9D8",
    width: "250px",
    marginTop: "-60px",
    height: "120px",
  };

  const logoStyle = {
    padding: "10px",
    width: "60px",
    background: "#FFFFFF",
    boxShadow: "3.63354px 3.63354px 21.8012px rgba(111, 111, 111, 0.1)",
    borderRadius: "14px",
  };

  const titleStyle = {
    fontSize: "20px",
    fontFamily: "Source Sans Pro",
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: "25px",
    color: "#545454",
    marginTop: "16px",
    textAlign: "center",
  };

  const descriptionStyle = {
    marginTop: "8px",
    textAlign: "justify",
    fontSize: "14px",
    lineHeight: "28px",
    color: "#545454",
  };

  return (
    <div style={cardDecoration}>
      <FireGradientWrapper>
        
      <div className="" style={cardStyle}>
        <div style={headerContainerStyle}>
          <div style={logoContainerStyle}>
            <div>
              <img style={logoStyle} src={logo} alt={name} />
            </div>
          </div>
        </div>
        <h3 style={titleStyle}>{name}</h3>
        <p style={descriptionStyle}>{description}</p>
      </div>
      </FireGradientWrapper>
    </div>
  );
};

// Main Integrations component
function Integrations() {
  const containerStyle = {
    marginTop: "40px",
  };

  const contentWrapperStyle = {
    backgroundColor: "#F3F8FF",
    borderRadius: "50px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    margin: "0px 80px",
  };

  const headingContainerStyle = {
    marginTop: "30px",
  };

  const headingStyle = {
    fontFamily: "Source Sans Pro",
    fontStyle: "normal",
    fontWeight: "700",
    fontSize: "45px",
    lineHeight: "75px",
    color: "#000000",
  };

  const cardsContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginTop: "-20px",
    marginBottom: "80px"
  };

  return (
    <div style={containerStyle}>
      <div className={styles.benefit} style={contentWrapperStyle}>
        {/* Section Heading */}
        <div style={headingContainerStyle} className={styles.heading}>
          <h1 className={styles.heading} style={headingStyle}>
            Integrations we provide
          </h1>
        </div>

        {/* Integration Cards Grid */}
        <div style={cardsContainerStyle} className="gap-10">
          {INTEGRATIONS.map((integration) => (
            <IntegrationCard
              key={integration.id}
              name={integration.name}
              logo={integration.logo}
              description={integration.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Integrations;
