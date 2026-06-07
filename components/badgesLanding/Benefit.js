import React from "react";
import styles from "../../styles/Badges.module.sass";
import FireGradientWrapper from "../ui/fire-gradient-wrapper";

// Benefit card data
const BENEFITS = [
  {
    id: 1,
    icon: "/images/recognition.png",
    iconWidth: "50px",
    title: "Recognition & Retention",
    description:
      "You can improve recognition and retention in your organization by implementing digital badging. Digital badges recognize individuals for their achievements and skills, boosting retention rates and creating a culture of recognition. You can issue badges to students / clients for training programs, mastering new skills, or reaching other milestones. They can display these badges on social media, email signatures, or websites to give themselves a sense of accomplishment and pride. Digital badges are a powerful tool for recognizing and retaining top talent in any industry.",
  },
  {
    id: 2,
    icon: "/images/gaming.png",
    iconWidth: "75px",
    title: "Gamification / Improved Engagement",
    description:
      "Gamification has become an increasingly popular strategy in various industries. By adding elements of gameplay to trivial processes, businesses or institutes can engage and motivate their customers, employees, students or stakeholders to achieve certain goals or behaviors. Digital badges are one of the most effective tools in gamification, as they provide tangible recognition of achievements and skills. These badges can be displayed on social media profiles, email signatures, or online resumes, serving as a form of digital credentials or micro-certifications.",
  },
  {
    id: 3,
    icon: "/images/visibility.png",
    iconWidth: "75px",
    title: "Enhanced Brand Visibility & Credibility",
    description:
      "In the digital age, digital badges offer an effective way for individuals and organizations to showcase their expertise and achievements online. They can be easily shared on social media, displayed on professional profiles, and attract potential clients or employers. Each badge contains metadata that can be easily accessed and verified online. Organizations can also use digital badges to recognize and reward employees, fostering a culture of excellence. Overall, digital badges are a powerful tool for building a positive reputation and credibility in the industry.",
  },
];

// Reusable BenefitCard component
const BenefitCard = ({ icon, iconWidth, title, description }) => {
  const cardDecoration = {
    marginTop: "20px",
    marginBottom: "40px",
    marginRight: "45px",
    marginLeft: "45px",
    background: "#FFFFFF",
    borderRadius: "14px",
    boxShadow: "3.63354px 3.63354px 21.8012px rgba(111, 111, 111, 0.1)",
  };

  const cardStyle = {
    flexDirection: "column",
    display: "flex",
    alignItems: "center",
    padding: "24px",
    width: "340px",
    height: "475px",
  };

  const iconContainerStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "10px",
  };

  const iconStyle = {
    marginTop: "-10px",
    padding: "10px",
    width: iconWidth,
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
    marginLeft: "20px",
    marginTop: "-10px",
    color: "#545454",
  };

  const descriptionStyle = {
    marginTop: "12px",
    textAlign: "justify",
    fontSize: "14px",
    lineHeight: "28px",
    color: "#545454",
  };

  return (
    <div style={cardDecoration}>
      <FireGradientWrapper>
        <div className={styles.benefitCard} style={cardStyle}>
          <div style={iconContainerStyle}>
            <div>
              <img style={iconStyle} src={icon} alt={title} />
            </div>
            <h3 style={titleStyle}>{title}</h3>
          </div>
          <p style={descriptionStyle}>{description}</p>
        </div>
      </FireGradientWrapper>
    </div>
  );
};

// Main Benefit component
function Benefit() {
  const containerStyle = {
    marginTop: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
  };

  return (
    <div style={containerStyle} className={styles.benefit}>
      <div className={styles.benefit} style={contentWrapperStyle}>
        {/* Section Heading */}
        <div style={headingContainerStyle} className={styles.heading}>
          <h1 className={styles.heading} style={headingStyle}>
            How Digital Badges can benefit you?
          </h1>
        </div>

        {/* Benefit Cards Grid */}
        <div style={cardsContainerStyle} className={styles.benefit}>
          {BENEFITS.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              icon={benefit.icon}
              iconWidth={benefit.iconWidth}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Benefit;
