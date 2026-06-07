import { GetStaticPaths, GetStaticProps } from "next";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import remarkGfm from "remark-gfm";
import {
  getBlogSlugs,
  getBlogBySlug,
  getAllBlogs,
  BlogPostMetadata,
} from "../../lib/blog";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { ArticleSEO } from "@/components/seo/ArticleSEO";
import Layout from "@/components/layout";
import styles from "../../styles/Stories.module.sass";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import HeaderLanding from "@/components/header/landing/HeaderLanding";
import FooterSeven from "@/components/footer/FooterSeven";
import CopyRightFive from "@/components/footer/CopyRightFive";
import { ChevronRight, FileText, List } from "lucide-react";
import GlobalFAQ from "@/components/global/GlobalFAQ";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Intercom = dynamic(() => import("@/elements/intercom"), { ssr: false });

interface BlogPostProps {
  metadata: BlogPostMetadata;
  mdxSource: MDXRemoteSerializeResult;
  toc: { id: string; text: string; level: number }[];
  relatedBlogs: BlogPostMetadata[];
  faqs: Array<{ question: string; answer: string }>;
}

export default function BlogPost({
  metadata,
  mdxSource,
  toc,
  relatedBlogs,
  faqs,
}: BlogPostProps) {
  const [showIntercom, setShowIntercom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5 && !showIntercom) {
        setShowIntercom(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showIntercom]);

  const formattedDate = metadata.date
    ? format(parseISO(metadata.date), "MMM dd, yyyy")
    : "";

  return (
    <Layout>
      {showIntercom && <Intercom />}
      <div className="font-source-sans-pro bg-white min-h-screen">
        <HeaderLanding />

        <ArticleSEO
          title={metadata.title}
          description={metadata.description}
          authorName={metadata.author}
          publishDate={metadata.date}
          url={`https://certopus.com/blog/${metadata.slug}`}
          image={metadata.featuredImage}
          faqs={faqs}
        />

        {/* Hero Section */}
        <section className="bg-white flex flex-col items-center w-full pb-4">
          <div className="w-full px-4 sm:px-6 md:px-8 mt-2 md:mt-4 max-w-[1344px] mx-auto">
            {/* Breadcrumbs */}
            <nav aria-label="breadcrumb" className="mb-6 px-2">
              <ol className="flex flex-wrap items-center space-x-2 text-sm text-gray-500">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#FF6E30] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight size={14} />
                </li>
                <li>
                  <Link
                    href="/blogs"
                    className="hover:text-[#FF6E30] transition-colors"
                  >
                    Blogs
                  </Link>
                </li>
                <li>
                  <ChevronRight size={14} />
                </li>
                <li className="font-medium text-gray-900 truncate max-w-[200px] md:max-w-md">
                  {metadata.title}
                </li>
              </ol>
            </nav>

            <div
              className={`w-full px-6 py-8 md:px-10 md:py-12 rounded-[20px] shadow-lg overflow-hidden relative bg-[#011E53] !h-auto ${styles.heroCard || ""}`}
              style={
                {
                  border: "solid 1px #011E53",
                  "--soft-shadow-color": "#FF6E30",
                } as React.CSSProperties
              }
            >
              <div
                className={styles.rotateClockwise || ""}
                style={{
                  placeContent: "center",
                  placeItems: "center",
                  width: "150%",
                  height: "200%",
                  position: "absolute",
                  top: "-50%",
                  left: "-25%",
                  zIndex: "0",
                  opacity: 0.6,
                }}
              />
              <div
                style={{
                  backdropFilter: "blur(120px)",
                  WebkitBackdropFilter: "blur(120px)",
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: "1",
                }}
              ></div>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  backgroundImage:
                    "url(https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png)",
                  opacity: "0.1",
                  backgroundSize: "64px",
                  backgroundRepeat: "repeat",
                  zIndex: "2",
                }}
              ></div>

              {/* Right Image Area - Absolute to card */}
              {metadata.featuredImage && (
                <div
                  className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden z-[3] pointer-events-none hidden lg:block "
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent, black 25%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent, black 25%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={metadata.featuredImage}
                    alt={`Cover image for ${metadata.title}`}
                    className="object-cover w-full h-full object-right"
                  />
                </div>
              )}

              <div className="flex w-full items-center justify-between flex-col lg:flex-row gap-6 lg:gap-8 relative z-10 min-h-[300px]">
                {/* Left Content Area */}
                <div className="flex flex-col w-full gap-3 md:gap-4 lg:max-w-[700px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="m-0 text-[#FF6E30] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.1em] opacity-90">
                      {metadata.tags?.[0] || "Article"}
                    </p>
                    <span className="text-white/40 text-xs">•</span>
                    <span className="text-white/70 text-xs font-medium">
                      {metadata.readTime}
                    </span>
                  </div>

                  <h1 className="text-balance m-0 font-playfair text-white text-[32px] sm:text-[36px] md:text-[42px] lg:text-[48px] font-bold leading-[1.15]">
                    {metadata.title}
                  </h1>

                  <div className="flex flex-col gap-4 mt-2">
                    <p className="text-white/80 text-[16px] lg:text-[18px] leading-[1.6] max-w-xl mb-4">
                      {metadata.description}
                    </p>

                    <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                      {metadata.authorImage ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden ">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={metadata.authorImage}
                            alt={metadata.author}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#FF6E30] flex items-center justify-center text-white font-bold text-lg shadow-sm shrink-0 border border-white/20">
                          {metadata.author.charAt(0)}
                        </div>
                      )}
                      <div className="flex flex-col">
                        <p className="text-[14px] font-bold text-white mb-0.5">
                          {metadata.author}
                        </p>
                        <p className="text-[12px] text-white/60">
                          Updated on {formattedDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Main Content Area */}
        <section className="bg-white py-10 md:py-12 border-t border-gray-50">
          <div className="mx-auto w-full max-w-screen-xl px-4 md:px-8">
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
              {/* Left Sidebar (TOC) */}
              <div className="lg:w-[280px] flex-shrink-0 order-2 lg:order-1 pt-8 lg:pt-0">
                <div className="lg:sticky lg:top-32">
                  {toc && toc.length > 0 && (
                    <div className="mb-10">
                      <h5 className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-5">
                        In this article
                      </h5>
                      <nav className="flex flex-col space-y-3.5 relative max-h-[60vh] overflow-y-auto lg:max-h-none lg:overflow-visible">
                        {toc.map((item, index) => (
                          <a
                            key={index}
                            href={`#${item.id}`}
                            className={`text-[15px] hover:text-[#011E53] transition-colors leading-snug ${item.level === 3 ? "pl-4 text-gray-500" : "text-gray-600 font-medium"}`}
                          >
                            {item.text}
                          </a>
                        ))}
                      </nav>
                    </div>
                  )}

                  <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl">
                    <h4 className="font-playfair text-lg font-bold text-[#011E53] mb-2">
                      Ready to automate?
                    </h4>
                    <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                      Join thousands of organizations using Certopus to issue
                      verifiable digital credentials.
                    </p>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-[#FF6E30] text-white text-sm font-semibold rounded-lg hover:bg-[#E55A1F] transition-colors shadow-sm"
                    >
                      Get Started Free
                    </Link>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 max-w-[800px] order-2 lg:order-2">
                <div className="prose-container max-w-none prose-lg text-gray-600 leading-relaxed font-source-sans-pro prose-headings:scroll-mt-24 prose-img:my-8 md:prose-img:my-10">
                  <MDXRemote {...mdxSource} components={mdxComponents} />
                </div>

                {/* Book a Demo CTA block */}
                <Link
                  href="https://cal.com/vraj-certopus/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="card-elevated border border-gray-100 flex items-center justify-between gap-6 mt-12 md:mt-16 p-6 md:p-8">
                    <div className="flex-1">
                      <h4 className="font-playfair text-xl md:text-2xl font-bold text-brand-primary mb-2">
                        Ready to issue verifiable credentials?
                      </h4>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        Book a personalized demo with our founder to streamline
                        your digital credentialing workflow.
                      </p>
                    </div>
                    <div className="flex-shrink-0 flex flex-col items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/team/vraj.png"
                        alt="Vraj Gohil - Founder"
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      {/* Arrow with book a demo text */}
                      <div className="flex items-center gap-1 text-sm font-semibold text-brand-secondary">
                        Book a Demo
                        <ChevronRight size={16} className="ml-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        {faqs && faqs.length > 0 && (
          <section className="bg-white">
            <GlobalFAQ
              faqs={faqs}
              title="Frequently Asked Questions"
              containerClassName="py-16 md:py-24"
            />
          </section>
        )}

        {/* Related Resources */}
        {relatedBlogs && relatedBlogs.length > 0 && (
          <section className="bg-gray-50 py-20 border-t border-gray-100">
            <div className="mx-auto w-full max-w-screen-xl px-4 md:px-8">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-primary">
                  Related resources
                </h2>
                <div className="hidden sm:flex space-x-2">
                  <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-colors">
                    <ChevronRight size={20} className="rotate-180" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedBlogs.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/blog/${blog.slug}`}
                    className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-soft-lg transition-all duration-300 border border-gray-100 flex flex-col h-full"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-gray-100">
                      {blog.featuredImage ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={blog.featuredImage}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </>
                      ) : (
                        <div className="w-full h-full bg-brand-primary/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                          <FileText
                            className="text-brand-primary opacity-20"
                            size={48}
                          />
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center space-x-3 text-xs mb-4">
                        <div className="flex items-center text-brand-secondary font-bold uppercase tracking-wider">
                          <FileText size={14} className="mr-1" />
                          Article
                        </div>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500 font-medium">
                          {blog.readTime}
                        </span>
                      </div>
                      <h3 className="font-playfair text-xl font-bold text-brand-primary mb-6 line-clamp-3 group-hover:text-brand-secondary transition-colors">
                        {blog.title}
                      </h3>
                      <div className="mt-auto pt-4 text-brand-secondary font-semibold text-sm flex items-center">
                        Read more{" "}
                        <ChevronRight
                          size={16}
                          className="ml-1 group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="px-6 mx-auto max-w-7xl" data-aos="fade-up">
          <FooterSeven />
          <CopyRightFive />
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = getBlogSlugs();
  const paths = [];

  for (const slug of slugs) {
    if (locales) {
      for (const locale of locales) {
        paths.push({ params: { slug: slug.replace(/\.mdx$/, "") }, locale });
      }
    } else {
      paths.push({ params: { slug: slug.replace(/\.mdx$/, "") } });
    }
  }

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BlogPostProps> = async ({
  params,
  locale = "en",
}) => {
  const slug = params?.slug as string;
  const { metadata, content, toc, faqs } = getBlogBySlug(slug);

  // Serialize MDX
  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
    },
  });

  // Get related blogs (excluding current)
  const allBlogs = getAllBlogs();
  const relatedBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "home"])),
      metadata,
      mdxSource,
      toc: toc || [],
      relatedBlogs,
      faqs: faqs || [],
    },
  };
};
