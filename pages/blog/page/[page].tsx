import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { getPaginatedBlogs, getTotalPages, BlogPostMetadata } from '../../../lib/blog';
import { format, parseISO } from 'date-fns';
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Layout from '@/components/layout';
import Pagination from '@/components/blog/Pagination';
import HeaderLanding from '@/components/header/landing/HeaderLanding';
import FooterSeven from '@/components/footer/FooterSeven';
import CopyRightFive from '@/components/footer/CopyRightFive';

interface BlogsPageProps {
  blogs: BlogPostMetadata[];
  currentPage: number;
  totalPages: number;
}

export default function BlogsPage({ blogs, currentPage, totalPages }: BlogsPageProps) {
  return (
    <Layout>
      <Head>
        <title>Certopus Blog - Page {currentPage} | Digital Verification Insights</title>
        <meta name="description" content={`Detailed insights and resources about Digital Verifiable Certificates, Open Badges. Page ${currentPage}.`} />
        {/* Help crawlers understand pagination relationships */}
        <link rel="canonical" href={`https://certopus.com/blog/page/${currentPage}`} />
        {currentPage > 1 && (
          <link rel="prev" href={currentPage === 2 ? 'https://certopus.com/blog' : `https://certopus.com/blog/page/${currentPage - 1}`} />
        )}
        {currentPage < totalPages && (
          <link rel="next" href={`https://certopus.com/blog/page/${currentPage + 1}`} />
        )}
      </Head>
      
      <div className="font-source-sans-pro bg-gray-50 min-h-screen flex flex-col">
        <HeaderLanding />
        
        <main className="flex-grow">
          {/* Hero Banner Section */}
          <section className="bg-brand-primary pt-36 pb-32 md:pt-48 md:pb-40 relative overflow-hidden">
            {/* Visual Decoration Elements mapping Certopus brand shape */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary-light opacity-50 transform skew-x-12 translate-x-32 hidden md:block"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary rounded-full opacity-20 filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
              <span className="text-brand-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Our Resources</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-extrabold text-white mb-6 leading-tight">
                Certopus <span className="text-brand-secondary">Blog</span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed">
                Detailed insights, updates, and resources about Digital Verifiable Certificates, Open Badges, and Professional Certification.
              </p>
            </div>
          </section>

          {/* Blog Cards Grid */}
          <section className="container mx-auto px-6 pb-24 max-w-7xl -mt-16 md:-mt-24 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {blogs.map((blog) => (
                <Link key={blog.slug} href={`/blog/${blog.slug}`} className="group flex flex-col h-full bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transform hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-100">
                  {blog.featuredImage && (
                    <div className="aspect-[16/9] w-full overflow-hidden relative bg-certopus-light">
                      <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-transparent transition-colors z-10 duration-500" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={blog.featuredImage} 
                        alt={blog.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  )}
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex flex-wrap gap-2 mb-5">
                      {blog.tags?.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[11px] font-bold uppercase tracking-wider bg-brand-secondary/10 text-brand-secondary px-3 py-1.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold font-playfair text-brand-primary mb-4 leading-tight group-hover:text-brand-secondary transition-colors">
                      {blog.title}
                    </h2>
                    <p className="text-gray-600 text-base mb-6 line-clamp-3 flex-grow leading-relaxed">
                      {blog.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-brand-primary text-sm">{blog.author}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs font-medium text-gray-500">
                        <time dateTime={blog.date}>
                          {blog.date ? format(parseISO(blog.date), 'MMM d, yyyy') : ''}
                        </time>
                        <span className="text-brand-secondary/50">•</span>
                        <span>{blog.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16">
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </div>
          </section>
        </main>

        <FooterSeven />
        <CopyRightFive />
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const totalPages = getTotalPages();
  const paths = [];

  for (let page = 2; page <= totalPages; page++) {
    if (locales) {
      for (const locale of locales) {
        paths.push({ params: { page: page.toString() }, locale });
      }
    } else {
      paths.push({ params: { page: page.toString() } });
    }
  }

  return {
    paths,
    fallback: false, 
  };
};

export const getStaticProps: GetStaticProps = async ({ params, locale = 'en' }) => {
  const currentPage = parseInt(params?.page as string, 10);
  const totalPages = getTotalPages();

  if (currentPage === 1 || currentPage > totalPages || isNaN(currentPage)) {
    return {
      notFound: true,
    };
  }

  const blogs = getPaginatedBlogs(currentPage);
  
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "home"])),
      blogs,
      currentPage,
      totalPages,
    },
  };
};

