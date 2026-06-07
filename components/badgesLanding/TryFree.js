import React, { useState } from "react";
import { Playfair_Display } from "next/font/google";
import styles from "../../styles/Home.module.sass";
import Link from "next/link";
import { Button } from "../ui/button";
import { brandColors } from "@/lib/theme";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

function TryFree() {
  const [click1, setClick1] = useState(false);
  return (
    <div className="bg-[#011E5310] p-[110px] relative mt-80 md-mt-80">
      <div className="container px-4 mx-auto">
        <div className="flex justify-center w-full">
          <div
            className="w-full max-w-4xl mx-auto text-center"
            data-aos="fade-up"
            data-aos-duration="1200"
          >
            <div className="w-full text-center">
              <h3
                className={
                  styles.landingH3 +
                  " " +
                  playfairDisplay.className +
                  " text-center"
                }
                style={{
                  textAlign: "center",
                  width: "100%",
                  margin: "0 auto",
                }}
              >
                Starting with <span>Certopus</span> is simple, fast, and free.
              </h3>
            </div>
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay="150"
          className="flex flex-wrap justify-center w-full gap-4"
          style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}
        >
          {/*  */}
          <Link href="https://cal.com/vraj-certopus/30min">
            <Button

              variant="primary"
              size="lg"
              className="text-base"
            >
              Book a Demo
            </Button>
          </Link>
          {/*  */}
          <Link href="https://app.certopus.com">
            <Button
              variant="outline"
              size="lg"
              className="text-base bg-card"
            >
              Start Free Trial
            </Button>
          </Link>

          {/*  */}
          <Link href="https://app.certopus.com">
            <Button
              href="/pricing"
              variant="outline"
              size="lg"
              className="text-base bg-card"
            >
              Pricing
            </Button>
          </Link>
        </div>
        <div
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay="250"
          className="w-full text-center text-base text-[#6b6b6b] pt-4"
        >
          No Credit Card Required.
        </div>
      </div>
      {/*  /.container */}
      <img
        src="/images/shape/210.svg"
        alt="shape"
        className="absolute bottom-0 right-0"
        style={{width:"11%"}}
      />
      <img
        src="/images/shape/211.svg"
        alt="shape"
        className="absolute top-0 left-0"
        style={{width:"11%"}}
      />
    </div>
  );
}

export default TryFree;
