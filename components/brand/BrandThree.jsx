import React from "react";

const BrandImages = [
  "logo-32",
  "logo-33",
  "logo-34",
  "https://integrately.com/images/integrately-logo.svg",
  "logo-36",
  "logo-37",
  "logo-38",
];

const BrandThree = () => {
  return (
    <>
      {BrandImages.map((val, i) => (
        <div
          className="logo d-flex align-items-center justify-content-center"
          key={i}
        >
          <img src={val.includes('integrately') ? 'https://integrately.com/images/integrately-logo.svg': `images/logo/${val}.png`} alt="logo" />
        </div>
      ))}
    </>
  );
};

export default BrandThree;
