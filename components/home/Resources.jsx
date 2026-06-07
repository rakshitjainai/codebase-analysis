import React from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import styles from "../../styles/Home.module.sass";
import Image from "next/image";
import {Button} from "@/components/ui/button.tsx"
import { MoveRight } from "lucide-react";
import FireGradientWrapper from "@/components/ui/fire-gradient-wrapper";


const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

const data = [
  {
    image:
      "https://ik.imagekit.io/yfetaruyc/certification-programs-cover_tsgSGrKTkM.png?updatedAt=1702729302169&tr=w-600",
    title:
      "How to Create a Certification Program in 2023: Best Practices and Examples",
    subtitle:
      "Create a certification program in 2023 with these best practices and examples. Learn how to develop a certification program that is effective and engaging for your audience.",
    link: "https://blog.certopus.com/create-certification-program-2023",
    author: "Khushi Bhatia",
    date: "July 13, 2023",
    authorImage:
      "https://image.lexica.art/md2/a9bf7b9c-14c4-4a75-a496-acbd7d8649e2",
    category: "Blogs",
  },
  {
    image:
      "https://ik.imagekit.io/certotest/young_professionals_case_study_thumbnail_JVpWYAZZD.jpg?updatedAt=1707223228469",
    title: "What Young Professionals did to generate 107.3k web traffic?",
    subtitle:
      "Young Professionals issued digital certificates for the conferences, webinars, work experience programs, apprenticeships using Certopus to certify students.",
    link: "https://certopus.com/customers/youngprofessionals",
    author: "Young Professionals",
    date: "May 12, 2024",
    authorImage:
      "https://image.lexica.art/md2/a9bf7b9c-14c4-4a75-a496-acbd7d8649e2",
    category: "Customer Story",
  },
  {
    image:
      "https://ik.imagekit.io/yfetaruyc/zoom_webinar_certificates_cover_(1)_(2)_(1)_(1)_G2jU-L8Rt.jpeg?updatedAt=1703246732931&tr=w-600",
    title:
      "How to Generate Certificates for Zoom Meetings and Webinars: A Complete Guide",
    subtitle:
      "Learn how to generate certificates for zoom meetings and webinars in this complete guide. Find out why zoom certificates are useful and how to customize them.",
    link: "https://blog.certopus.com/how-to-generate-certificates-for-zoom-meetings-and-webinars",
    author: "Raj Bheda",
    date: "May 14, 2023",
    authorImage:
      "https://image.lexica.art/md2/a9bf7b9c-14c4-4a75-a496-acbd7d8649e2",
    category: "Tutorial",
  },
  {
    image:
      "https://ik.imagekit.io/yfetaruyc/digital-badges-cover_fWx6aapU4.webp?updatedAt=1703246732718&tr=w-600",
    title:
      "Digital badges : A beginner's guide on how they work and why they matter",
    subtitle:
      "Discover how digital badges work and why they're becoming increasingly important in various industries and educational institutions. Learn how to create and issue your own badges with our beginner's guide.",
    link: "https://blog.certopus.com/digital-badges",
    author: "Raj Bheda",
    date: "February 25, 2023",
    authorImage:
      "https://image.lexica.art/md2/a9bf7b9c-14c4-4a75-a496-acbd7d8649e2",
    category: "Blogs",
  },
];

function Resources(props) {
  // You can pass the card data as props
  // const { image, title, subtitle, button, backgroundColor, index } = props;

  return (
    <div className={styles.resources}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "32px",
        }}
      >
        <h3
          className={styles.landingH3 + " " + playfairDisplay.className}
          style={{
            // fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          Featured Resources
        </h3>
        <Link  href="https://blog.certopus.com"></Link>
        <Button variant="link" size="lg" className="text-lg">View all<MoveRight/></Button>
      </div>
      <div className={styles.main}>
        {data.map((item, index) => {
          return (
            <FireGradientWrapper >
              <Card
                image={item.image}
                title={item.title}
                subtitle={item.subtitle}
                link={item.link}
                author={item.author}
                date={item.date}
                authorImage={item.authorImage}
                key={index}
                category={item.category}
              />
            </FireGradientWrapper>
          );
        })}
      </div>
    </div>
  );
}

export default Resources;

function Card(props) {
  const { image, title, subtitle, link, author, date, authorImage, category } =
    props;
  return (
    <Link target="_blank" rel="noreferrer" className={styles.card} href={link}>
      <div
        style={{
          width: "100%",
          height: "250px",
          position: "relative",
        }}
      >
        <Image
          src={image}
          alt={title}
          fill="responsive"
          style={{
            objectFit: "cover",
          }}
        />
      </div>
      <div
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          height: "300px",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            color: "#ff6e30",
          }}
        >
          {category}
        </p>
        <h3
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "8px",
            color: "#2C353D",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "16px",
            lineHeight: "20px",
            color: "#2C353D",
          }}
        >
          {subtitle}
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            marginTop: "auto",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "#2C353D",
            }}
          >
            {author}
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#2C353D90",
              marginLeft: "auto",
            }}
          >
            {date}
          </p>
        </div>
      </div>
    </Link>
  );
}
