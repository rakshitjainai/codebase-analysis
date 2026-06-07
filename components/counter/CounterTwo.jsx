import React from "react";
import CountUp from "react-countup";

const counterUpContent = [
  {
    startCount: 0,
    endCount: 51250,
    endPointText: "+",
    meta: "Certificates issued",
    animationDelay: "0",
  },
  {
    startCount: 0,
    endCount: 65,
    endPointText: "+",
    meta: "Countries trust Certopus",
    animationDelay: "100",
  },
  {
    startCount: 0,
    endCount: 700,
    endPointText: "+",
    meta: "Organizations using Certopus",
    animationDelay: "200",
  },
];

const CounterTwo = () => {
  return (
    <div className="row justify-content-center">
      {counterUpContent.map((val, i) => (
        <div
          className="col-lg-4 col-sm-6"
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay={val.animationDelay}
          key={i}
        >
          <div className="counter-box-four">
            <h2 className="number">
              <span className="timer">
                {" "}
                <CountUp
                  start={val.startCount}
                  end={val.endCount}
                  duration={1}
                  redraw={true}
                  enableScrollSpy
                >
                  {({ countUpRef }) => <span ref={countUpRef} />}
                </CountUp>
              </span>
              {val.endPointText}
            </h2>
            <p className="font-source-sans-pro">{val.meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CounterTwo;
