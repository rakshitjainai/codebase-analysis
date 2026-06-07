import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function TestimonialFour() {
  const settings = {
    dots: true,
    arrow: false,
    infinite: true,
    speed: 900,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const TestimonilContent = [
    {
      img: "77",
      desc: `I've been searching for an app like Certopus for years. As a teacher with thousands of students, I was paying someone to create individual certificates each week. Now I can just input excel file and I'm done. I love it and purchased it based on my student count.`,
      reviewerName: "Keith Graves",
      country: "Graves and Associates LLC.",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `I've been blown away by Certopus after testing it for a couple of days. It's easy to use and has a range of great templates. The founder is responsive and answered my data protection/GDPR questions. LinkedIn integration is great for promotions. I'm looking forward to using Certopus and recommend it.`,
      reviewerName: "Adrian Reed",
      country: "Blackmetric Business Solutions",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `I was searching for the right certification awarding solution for our online/blended learning ecosystem and found Certopus to be the perfect fit. It has a clean and modern user interface, and the first batch of certifications were issued smoothly.`,
      reviewerName: "Zia ul Mazafary",
      country: "COTHM Dubai",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `Certopus enables bulk generation and sending of personalized certificates through mass email campaigns, saving time and labor. The verification system is robust and unique, and can even detect altered pixels. Extremely useful for businesses issuing certificates and highly recommended.`,
      reviewerName: "Juned Vhora",
      country: "Aaron Solution",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `I found Certopus while searching for digital certificate services and have been very impressed with it, especially with the support. It's great to see that there are more features coming soon, and I'm excited to be an early adopter and watch Certopus grow.`,
      reviewerName: "George Morris",
      country: "Platform Limited",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `Certopus is easy to use and produces high-quality certificates with multiple design options. It has useful integrations and responsive support. Recommended for education and training institutes or anyone needing verifiable and tamper-resistant certificates.`,
      reviewerName: "Paul Valles",
      country: "1VP PUBLISHING",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `I really like all the features of Certopus, it's very convenient and saves a lots of time. The functionality of the design tools is also handy and one can easily understand in one go, also the mailing system is effectively customizable which is a very nice feature.`,
      reviewerName: "Sandeep Dwivedi",
      country: "Gururo Pvt Ltd",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },

    {
      img: "77",
      desc: `Certopus has clean and easy to use UI with a helpful onboarding feature which shows that the team behind it is very thoughtful and client oriented. Live support is quick and active. The UX is nice with the ability to upload and customize your own certificate designs. Highly recommend it.`,
      reviewerName: "Eugen Popa",
      country: "Hypnosis Trainer",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },

    {
      img: "77",
      desc: `Certopus has professional customer service and a robust certificate builder. Certificate sizing is convenient. Emailing is easy and has multiple verification options. Overall, I'm confident in using the system with clients and appreciate their dedication.`,
      reviewerName: "Adam McGough",
      country: "MFE Design",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `We use Certopus to give our customers a certificate after the joined an online course of our products. after this each participant gets his own certificate and in the future we will also use it for the digital badges on the websites. Great tool and great support team!`,
      reviewerName: "Sascha",
      country: "Spielzeug 3 AG",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `Certopus has a library of nice templates that make it easy to create and send certificates. The ability to link them to my company's LinkedIn and social media pages also serves as a marketing tool. I can see myself using Certopus regularly and I give it 5 stars.`,
      reviewerName: "Barum Jeffries",
      country: "reclearn",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `Certopus is very simple and easy to use. I like its interface and love the fact that it has a QR code generator, ability to send mails to recipients as well as the ability for the recipients to add their certificates to LinkedIn. Awesome product!`,
      reviewerName: "Neeraj Heerani",
      country: "",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },

    {
      img: "77",
      desc: ` With Certopus, we have made our certification process hassle-free. Saves time and boosts productivity! I'll highly recommend this cost-effective certification solution.`,
      reviewerName: "Dr. Konguvel E",
      country: "VIT Vellore",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
    {
      img: "77",
      desc: `Certopus is very efficient, user-friendly and has stood as a quick fix to save time and the environment. It's a perfect website that promotes eco-friendly products and fights forgery by creating verifiable certificates.`,
      reviewerName: "Dr. Parth Shah",
      country: "CHARUSAT",
      stars: ["fa-star", "fa-star", "fa-star", "fa-star", "fa-star"],
    },
  ];

  return (
    <Slider {...settings}>
      {TestimonilContent.map((val, i) => (
        <div className="item" key={i}>
          <div className="feedback-wrapper">
            <div className="flex flex-col items-center">
              <div className="flex flex-col items-start">
                <img
                  src={`images/icon/${val.img}.svg`}
                  alt="icon"
                  className="icon"
                />
                <p className="mt-2">{val.desc}</p>
                <div className="flex justify-between items-center w-full mt-4">
                  <h6 className="text-lg font-semibold">
                    {val.reviewerName},<br />
                    <span className="text-gray-500">{val.country}</span>
                  </h6>
                  <ul className="flex">
                    {val.stars.map((star, index) => (
                      <li key={index}>
                        <i className={`fa ${star}`} aria-hidden="true"></i>
                      </li>
                    ))}
                    {Array(5 - val.stars.length)
                      .fill(0)
                      .map((_, index) => (
                        <li key={index + val.stars.length}>
                          <i className="fa fa-star-o" aria-hidden="true"></i>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
}
