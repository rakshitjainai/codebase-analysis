import { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { format, parseISO, isValid } from 'date-fns';
import Layout from '@/components/layout';
import HeaderLanding from '@/components/header/landing/HeaderLanding';
import FooterSeven from '@/components/footer/FooterSeven';
import CopyRightFive from '@/components/footer/CopyRightFive';
import { getAllUnifiedBlogs, getBlogsByCategory, UnifiedBlogPost } from '../../lib/legacyBlog';
import { ArrowRight, ArrowLeft, Search } from 'lucide-react';
import { useState, useRef } from 'react';
import { Playfair_Display } from "next/font/google";
import BlogCard from '@/components/blog/BlogCard';

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: "700",
});

interface BlogsIndexProps {
  featuredPosts: UnifiedBlogPost[];
  categorySections: { title: string; posts: UnifiedBlogPost[] }[];
  recentPosts: UnifiedBlogPost[];
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return '';
  const date = parseISO(dateStr);
  return isValid(date) ? format(date, 'MMM dd, yyyy') : dateStr;
};

// --- Components ---

function HeroCarousel({ posts }: { posts: UnifiedBlogPost[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollNext = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: scrollLeft + clientWidth, behavior: 'smooth' });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: scrollLeft - clientWidth, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      setActiveIndex(Math.round(scrollLeft / clientWidth));
    }
  };

  if (!posts || posts.length === 0) return null;

  return (
    <div className="overflow-hidden mb-16">
      <div className="mx-auto w-full max-w-screen-2xl px-0 lg:px-12 xl:px-16">
        <div className="-ml-8 bg-gray-50 lg:bg-transparent relative">
          <div 
            ref={scrollRef} 
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {posts.slice(0, 5).map((post, index) => (
              <div key={post.slug || index} className="relative shrink-0 grow-0 basis-full pl-8 snap-center transition-opacity duration-300">
                <Link href={post.link || `/blog/${post.slug}`} className="group block h-full">
                  <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] rounded-2xl bg-white lg:bg-gray-50 h-full shadow-sm lg:shadow-none overflow-hidden">
                    <div className="flex flex-col justify-center lg:p-10 py-8 px-6 lg:order-1 order-2">
                      <div className="text-[14px] font-bold text-[#FF6E30] uppercase tracking-wider mb-4">
                        Article • {post.readTime || '5 min read'}
                      </div>
                      <h2 className={`${playfairDisplay.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#011E53] leading-tight group-hover:text-[#FF6E30] transition-colors line-clamp-3`}>
                        {post.title}
                      </h2>
                      <div className="mt-8 flex items-center gap-3">
                        {post.authorImage ? (
                          <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-gray-200">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.authorImage} alt={post.author || 'Author'} className="object-cover w-full h-full" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg shrink-0">
                            {(post.author || 'C').charAt(0)}
                          </div>
                        )}
                        <div className="flex flex-col">
                          <p className="text-[16px] font-bold text-[#011E53] mb-0">
                            {post.author || 'Certopus Team'}
                          </p>
                          <p className="text-[14px] text-gray-500 line-clamp-1">
                            {post.category || 'Digital Credentials'}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="relative lg:rounded-2xl w-full lg:p-3 lg:order-2 order-1 h-full min-h-[300px] lg:min-h-[400px]">
                      <div className="overflow-hidden aspect-[2/1] lg:h-full lg:rounded-xl bg-gray-200">
                        {post.featuredImage && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={post.featuredImage} 
                            alt={post.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-end gap-x-8 mt-6 lg:px-0 px-4">
          <div className="flex w-full items-center gap-x-1 lg:gap-x-3">
             {posts.slice(0, 5).map((_, i) => (
                <div key={i} className="h-[2px] w-full bg-gray-200 overflow-hidden relative rounded-full">
                   <div 
                     className={`absolute top-0 left-0 h-full bg-[#011E53] transition-all duration-300 ${activeIndex === i ? 'w-full' : 'w-0'}`}
                   ></div>
                </div>
             ))}
          </div>
          <div className="flex items-center gap-x-3">
            <button 
              onClick={scrollPrev}
              disabled={activeIndex === 0}
              className="flex size-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200 disabled:opacity-50 text-[#011E53]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollNext}
              disabled={activeIndex === posts.slice(0, 5).length - 1}
              className="flex size-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200 disabled:opacity-50 text-[#011E53]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewsletterSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          
          <div className="relative overflow-hidden py-10 px-8 rounded-2xl bg-[#011E53] shadow-lg border border-[#011E53]">
            <div
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                backgroundImage: "url(https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png)",
                opacity: "0.1",
                backgroundSize: "64px",
                backgroundRepeat: "repeat",
                zIndex: "2",
              }}
            ></div>
            <div className="relative z-10">
              <div className={`${playfairDisplay.className} text-3xl md:text-4xl font-bold text-white text-balance mb-4 leading-tight`}>
                Get fresh insights, monthly
              </div>
              <p className="text-[16px] text-white/80 text-balance mb-8">
                No commitments, unsubscribe any time.
              </p>
              <form className="flex w-full max-w-[500px] flex-col space-y-2">
                <div className="relative inline-flex w-full items-center gap-x-2 lg:flex-row flex-col">
                  <div className="block w-full grow relative">
                    <input 
                      required 
                      type="email" 
                      placeholder="What's your email?" 
                      className="w-full h-[52px] px-4 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#FF6E30] text-[16px] text-gray-900"
                    />
                  </div>
                  <div className="w-full lg:w-auto shrink-0 lg:mt-0 mt-3">
                    <button type="submit" className="flex justify-center items-center rounded-xl bg-[#FF6E30] hover:bg-[#E55A1F] text-white font-semibold text-[16px] h-[52px] px-8 w-full transition-colors shadow-sm">
                      Subscribe
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="relative py-10 px-8 rounded-2xl bg-gray-50 border border-gray-200 overflow-hidden">
            <div className="flex flex-col justify-center h-full relative z-10 lg:max-w-[calc(100%-150px)]">
              <div className={`${playfairDisplay.className} text-3xl font-bold text-[#011E53] text-balance mb-4 leading-tight`}>
                Compare credential platforms
              </div>
              <p className="text-[16px] text-gray-600 text-pretty mb-8">
                Explore credentialing software options by features, compliance, pricing, and benefits to find the perfect fit.
              </p>
              <Link href="/digital-badge-platforms-buyer-guide" className="group flex items-center gap-2 text-gray-600 font-semibold hover:text-[#011E53] transition-colors">
                Explore guide
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- Main Page ---

export default function BlogsIndex({ featuredPosts, categorySections, recentPosts }: BlogsIndexProps) {
  return (
    <Layout>
      <Head>
        <title>Certopus Blog | Digital Verification Insights</title>
        <meta name="description" content="Detailed insights and resources about Digital Verifiable Certificates, Open Badges, and Professional Certification." />
      </Head>
      
      <div className="font-source-sans-pro bg-white min-h-screen flex flex-col">
        <HeaderLanding />
        
        <main className="flex-grow pt-24 md:pt-32">
          
          <section className="bg-white pb-6 overflow-visible">
            <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-8 lg:px-12 xl:px-16">
              <div className="flex flex-col items-stretch lg:items-start justify-between gap-y-6 lg:flex-row lg:items-end mb-10">
                <h1 className={`${playfairDisplay.className} text-5xl md:text-[64px] font-bold text-[#011E53] leading-tight tracking-tight`}>
                  The Certopus Blog
                </h1>
                <div className="flex flex-col lg:flex-row items-stretch gap-x-4">
                  <button type="button" className="flex items-center gap-x-2 rounded-xl border border-gray-200 px-4 py-3 transition-colors hover:bg-gray-50 focus:outline-none lg:size-[52px] lg:justify-center lg:p-0 text-gray-500">
                    <Search className="w-5 h-5 shrink-0" />
                    <span className="text-[15px] block lg:hidden">Search...</span>
                  </button>
                  <div className="hidden lg:block">
                    <button type="button" className="text-[15px] font-semibold rounded-xl border border-gray-200 text-gray-700 px-8 py-3.5 transition-colors hover:bg-gray-50 hover:text-[#011E53] focus:outline-none shadow-sm h-[52px]">
                      Explore categories
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <HeroCarousel posts={featuredPosts} />
          </section>

          <NewsletterSection />

          {categorySections.map((section, idx) => (
            <section key={idx} className="py-12 md:py-16">
              <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-8 lg:px-12 xl:px-16">
                <div className="mb-10 flex items-end justify-between gap-x-3">
                  <h2 className={`${playfairDisplay.className} text-3xl md:text-4xl font-bold text-[#011E53] min-w-0`}>
                    {section.title}
                  </h2>
                  <Link href="#" className="group hidden lg:inline-flex items-center gap-2 text-gray-500 hover:text-[#011E53] font-semibold transition-colors shrink-0">
                    View all
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-y-8">
                  {section.posts.slice(0, 3).map((post, i) => (
                    <BlogCard
                      key={i}
                      image={post.featuredImage || ''}
                      title={post.title}
                      subtitle={post.description}
                      link={post.link || `/blog/${post.slug}`}
                      author={post.author || 'Certopus Team'}
                      date={formatDate(post.date)}
                      category={post.category || 'Article'}
                    />
                  ))}
                </div>
                <div className="flex flex-col justify-center lg:hidden mt-8">
                  <Link href="#" className="inline-flex justify-center items-center w-full rounded-xl bg-gray-50 hover:bg-gray-100 text-[#011E53] border border-gray-200 font-semibold px-4 py-4 transition-colors">
                    View all
                  </Link>
                </div>
              </div>
            </section>
          ))}

          <section className="py-16 md:py-20 mt-8 border-t border-gray-100">
            <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-8 lg:px-12 xl:px-16">
              <div className="flex flex-wrap items-end justify-between gap-8 mb-12">
                <h2 className={`${playfairDisplay.className} text-4xl font-bold text-[#011E53]`}>Recently published</h2>
              </div>
              <div className="relative">
                <ul className="grid grid-cols-1 gap-x-4 gap-y-6 md:flex md:flex-col md:gap-0 md:divide-y md:divide-gray-200">
                  {recentPosts.slice(0, 10).map((post, i) => (
                    <li key={i}>
                      <Link href={post.link || `/blog/${post.slug}`} className="group flex flex-col items-start p-0 md:grid md:grid-cols-[240px_2fr_220px] md:items-center md:gap-x-8 md:py-6 lg:px-4 lg:hover:bg-gray-50 transition-colors rounded-xl">
                        <div className="relative overflow-hidden rounded-xl w-full mb-4 md:mb-0 border border-gray-100 shadow-sm">
                          <div className="aspect-[16/9] w-full bg-gray-100">
                            {post.featuredImage && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img 
                                src={post.featuredImage} 
                                alt="" 
                                className="w-full h-full object-cover lg:transition-transform lg:duration-300 lg:group-hover:scale-105"
                              />
                            )}
                          </div>
                        </div>
                        <div className="w-full">
                          <h3 className={`${playfairDisplay.className} text-xl md:text-2xl font-bold text-[#011E53] mb-2 group-hover:text-[#FF6E30] transition-colors leading-tight`}>
                            {post.title}
                          </h3>
                          <div className="hidden lg:block">
                            <p className="text-[16px] text-gray-600 line-clamp-2 leading-relaxed">
                              {post.description}
                            </p>
                          </div>
                        </div>
                        <div className="relative flex w-full md:justify-end mt-4 md:mt-0">
                          <div className="text-[15px] font-medium text-gray-500 lg:group-hover:opacity-0 transition-opacity">
                            {formatDate(post.date)}
                          </div>
                          <div className="pointer-events-none absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-lg bg-white p-2 opacity-0 lg:flex lg:group-hover:opacity-100 shadow-sm border border-gray-100 text-[#FF6E30] transition-opacity">
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          
        </main>

        <div className="px-6 mx-auto max-w-7xl" data-aos="fade-up">
          <FooterSeven />
          <CopyRightFive />
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale = 'en' }) => {
  const allBlogs = getAllUnifiedBlogs();
  const groupedBlogs = getBlogsByCategory();
  
  const featuredPosts = allBlogs.slice(0, 5); // Take top 5 recent posts as featured
  
  // Specific sections we want to highlight based on grouping
  const desiredCategories = [
    "Digital Credentials & Badges",
    "EdTech & LMS",
    "HR & Training",
    "Marketing & Growth",
    "Tech & AI",
    "Alternatives & Comparisons"
  ];

  const categorySections = desiredCategories
    .filter(cat => groupedBlogs[cat] && groupedBlogs[cat].length >= 1)
    .map(cat => ({
      title: cat,
      posts: groupedBlogs[cat].slice(0, 3) // First 3 posts for the category block
    }));

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "home"])),
      featuredPosts,
      categorySections,
      recentPosts: allBlogs,
    },
  };
};
