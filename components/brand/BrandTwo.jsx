import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const LogoSlider = [
  
  {
    img: "logo-1.png",
    url: "https://https://www.georgetown.edu/",
  },
  {
    img: "logo-2.svg",
    url: "https://igppa.co.uk/",
  },
  {
    img: "logo-3.svg",
    url: "https://www.isdb.org/",
  },
  {
    img: "UNITAR_Logo.svg",
    url: "https://www.unitar.org/",
  },
  {
    img: "logo-4.svg",
    url: "https://www.meritamerica.org/",
  },
  {
    img: "logo-5.png",
    url: "https://www.pdpu.ac.in/",
  },
  {
    img: "logo-6.png",
    url: "https://young-professionals.uk/",
  },
  {
    img: "logo-7.png",
    url: "https://vit.ac.in/",
  },
  {
    img: "logo-8.svg",
    url: "https://english.org/",
  },
  {
    img: "logo-9.svg",
    url: "https://platformtraining.com/",
  },
  {
    img: "logo-10.svg",
    url: "https://acri.com.au/",
  },
  {
    img: "logo-11.svg",
    url: "https://www.academiaespanol.com/",
  },
  {
    img: "logo-12.png",
    url: "https://charusat.ac.in/",
  },
  {
    img: "logo-13.svg",
    url: "https://qualistery.com/",
  },
  {
    img: "logo-14.svg",
    url: "https://cothm.ae/",
  },
  {
    img: "logo-15.svg",
    url: "https://www.sportsafety.com/",
  },
 
];

const BrandTwo = (props) => {
  //dark is when used on card
  const { isDark } = props;
  const settings = {
    dots: false,
    arrow: false,
    infinite: true,
    speed: 1000,
    slidesToShow: isDark ? 4 : 7,
    slidesToScroll: 1,
    autoplay: true,
    lazyLoad: "ondemand",
    // margin: 30,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: isDark ? 4 : 6,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: isDark ? 4 : 5,
        },
      },
      {
        breakpoint: 420,
        settings: {
          slidesToShow: 2 ,
          margin: 10,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {LogoSlider.map((val, i) => (
        <div
          className="img-meta d-flex align-items-center justify-content-center"
          key={i}
        >
          <a href={val.url}>
            <img
              style={{
                filter: isDark
                  ? "brightness(0%) invert(100%)"
                  : "brightness(0%)",
                objectFit: "contain",
                height: "60px",
                minHeight: "60px",
                padding: isDark ? "5px 20px" : "5px 30px",
                "-webkit-filter": isDark
                  ? "brightness(0%) invert(100%)"
                  : "brightness(0%)",
              }}
              src={`/images/logo/${val.img}`}
              alt="logo"
            />
          </a>
        </div>
      ))}
    </Slider>
  );
};

export default BrandTwo;
