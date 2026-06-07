import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import styles from "../../styles/Home.module.sass";
import ModalVideo from "react-modal-video";
import React from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import BookMeetingBtn from "../home/BookMeetingBtn";
const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head></head>
      <body className="min-h-screen bg-background font-sourcesans">
        {children}
      </body>
    </html>
  );
}

export default function CertopusIntro() {
  const [isOpen, setOpen] = React.useState(false);
  return (
    <section className="w-full py-16 md:py-24 bg-[#EBF8FF]">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center max-w-7xl mx-auto px-8">
        {/* Left Column */}
        <div className="space-y-8">
          <h1
            className={`${playfairDisplay.className} text-3xl md:text-6xl lg:text-7xl`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What&apos;s <span className="text-[#FF6634]">Certopus</span>?
          </h1>

          <p
            className="text-base md:text-base text-muted-foreground font-sourcesanspro leading-relaxed max-w-xl"
            style={{ wordSpacing: "0.1em" }}
          >
            Certopus simplifies certificate creation, signing, and customization
            for academic, professional, and event needs. Design personalized,
            secure, and professional certificates effortlessly. Ideal for
            educators, businesses, and event organizers.
          </p>
          <div className="flex items-center gap-6">
            <BookMeetingBtn />
          </div>
        </div>

        {/* Right Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderRadius: "16px",
            margin: "32px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={
              {
                objectFit: "contain",
                display: "flex",
                position: "relative",
                "--soft-shadow-color":
                  "linear-gradient(-45deg, #ff6e3090 0%, #231F2090 100%)",
              } as React.CSSProperties
            }
          >
            <div
              className={styles.cardSoftShadow}
              style={{
                background:
                  "linear-gradient(-45deg, #ff6e30 0%, ##231F20 100% ) !important",
              }}
            >
              <ModalVideo
                channel="youtube"
                isOpen={isOpen}
                videoId="KqZ7_b9JLf4"
                onClose={() => setOpen(false)}
              />
            </div>
            <Image
              width={720}
              height={(720 * 9) / 16}
              style={{
                borderRadius: "12px",
                border: "1px solid #000",
                width: "100%",
                height: "auto",
              }}
              src="https://ik.imagekit.io/certopus/extras/certopus_intro_thumbnail.png"
              alt="Certopus Get Started Video"
            />
            <div
              style={{
                position: "absolute",
                height: "100%",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              onClick={() => setOpen(true)}
            >
              <div
                className={styles.zoom}
                style={{
                  padding: "16px",
                  borderRadius: "50%",
                  backdropFilter: "blur(4px)",
                  backgroundColor: "rgba(255, 255, 255, 0.32)",
                }}
              >
                <img src="/images/icon/66.svg" width="60px" alt="icon" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
