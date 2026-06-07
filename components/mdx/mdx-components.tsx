import React from 'react';
import GlobalFAQ from '../global/GlobalFAQ';

function slugify(children: React.ReactNode): string {
  if (typeof children === 'string') {
    return children.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  if (Array.isArray(children)) {
    return children.map(child => typeof child === 'string' ? child : '').join('').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  return String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

// FAQ Component wrapper for MDX
const FAQComponent = ({ items }: { items: Array<{ question: string; answer: string }> }) => {
  if (!items || items.length === 0) return null;
  return <GlobalFAQ faqs={items} title="Frequently Asked Questions" containerClassName="py-10" />;
};

// Using standard tailwind utility classes for markdown content to fit the brand theme.
export const mdxComponents = {
  FAQ: FAQComponent,
  h1: (props: any) => (
    <h1 className="text-4xl md:text-5xl font-playfair font-bold text-brand-primary mb-6 mt-12" {...props} />
  ),
  h2: (props: any) => (
    <h2 id={slugify(props.children)} className="text-3xl font-playfair font-bold text-brand-primary mt-12 mb-6 scroll-mt-24" {...props} />
  ),
  h3: (props: any) => (
    <h3 id={slugify(props.children)} className="text-2xl font-inter font-semibold text-brand-primary mt-8 mb-4 shadow-none scroll-mt-24" {...props} />
  ),
  p: (props: any) => (
    <p className="text-lg text-[#4a5568] leading-relaxed mb-8 max-w-[70ch]" {...props} />
  ),
  a: (props: any) => (
    <a
      className="text-brand-secondary font-medium hover:text-brand-secondary-dark hover:underline transition-colors"
      {...props}
    />
  ),
  ul: (props: any) => (
    <ul className="list-disc list-inside text-lg text-[#4a5568] mb-8 space-y-3 marker:text-brand-secondary" {...props} />
  ),
  ol: (props: any) => (
    <ol className="list-decimal list-inside text-lg text-[#4a5568] mb-8 space-y-3 marker:text-brand-secondary font-semibold marker:font-bold" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote
      className="border-l-4 border-brand-secondary pl-6 md:pl-8 italic text-brand-primary bg-certopus-light/30 py-6 pr-6 my-10 rounded-r-2xl font-playfair text-xl md:text-2xl leading-relaxed shadow-sm"
      {...props}
    />
  ),
  pre: (props: any) => (
    <div className="rounded-xl overflow-hidden bg-[#0A2E6B] my-10 shadow-soft-lg">
      <pre className="p-6 text-sm text-gray-50 overflow-x-auto" {...props} />
    </div>
  ),
  code: (props: any) => (
    <code className="bg-blue-50 text-brand-primary px-2 py-1 rounded-md text-[0.9em] font-mono font-semibold" {...props} />
  ),
  img: (props: any) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="max-w-full h-auto rounded-xl shadow-soft my-10 mx-auto border border-gray-100" {...props} alt={props.alt || ''} />
  ),
  hr: (props: any) => <hr className="border-gray-200 my-12" {...props} />,
  table: (props: any) => (
    <div className="overflow-x-auto my-8 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-left border-collapse" {...props} />
    </div>
  ),
  thead: (props: any) => <thead className="bg-[#0A2E6B] text-white" {...props} />,
  th: (props: any) => (
    <th className="px-6 py-4 font-semibold text-sm tracking-wider border-b border-gray-200" {...props} />
  ),
  tbody: (props: any) => <tbody className="divide-y divide-gray-200 bg-white" {...props} />,
  tr: (props: any) => <tr className="hover:bg-gray-50 transition-colors" {...props} />,
  td: (props: any) => <td className="px-6 py-4 text-sm text-gray-700 leading-relaxed border-b border-gray-200" {...props} />,
};

