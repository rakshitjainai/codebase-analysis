import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import FireGradientWrapper from '@/components/ui/fire-gradient-wrapper';
import styles from '@/styles/Home.module.sass';

interface BlogCardProps {
  image: string;
  title: string;
  subtitle: string;
  link: string;
  author: string;
  date: string;
  category: string;
}

export default function BlogCard({
  image,
  title,
  subtitle,
  link,
  author,
  date,
  category,
}: BlogCardProps) {
  return (
    <FireGradientWrapper>
      <Link target="_blank" rel="noreferrer" className={styles.card} href={link}>
        <div
          style={{
            width: "100%",
            height: "250px",
            position: "relative",
          }}
        >
          <Image
            src={image || "https://ik.imagekit.io/yfetaruyc/certification-programs-cover_tsgSGrKTkM.png"}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
            {category || "Article"}
          </p>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              marginBottom: "8px",
              color: "#2C353D",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "20px",
              color: "#2C353D",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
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
    </FireGradientWrapper>
  );
}
