import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

export interface BlogPostMetadata {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorImage?: string;
  date: string;
  readTime: string;
  tags: string[];
  featuredImage?: string;
}

export interface BlogPost {
  metadata: BlogPostMetadata;
  content: string;
  toc: { id: string; text: string; level: number }[];
  faqs: Array<{ question: string; answer: string }>;
}

const blogsDirectory = path.join(process.cwd(), 'content/blogs');

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(blogsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(blogsDirectory);
  return fileNames.filter(fileName => fileName.endsWith('.mdx'));
}

export const AUTHOR_IMAGES: Record<string, string> = {
  "Khushi Bhatia": "https://ik.imagekit.io/yfetaruyc/kb_duLcRwueS8.png?tr=w-300",
  // Add other authors here
};

export function getBlogBySlug(slug: string): BlogPost {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(blogsDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const { data, content } = matter(fileContents);
  const stats = readingTime(content);
  
  const authorName = data.author || (data.authors ? data.authors[0] : '');

  const metadata: BlogPostMetadata = {
    slug: realSlug,
    title: data.title || '',
    description: data.description || '',
    author: authorName,
    authorImage: data.authorImage || AUTHOR_IMAGES[authorName] || '',
    date: data.date ? (data.date instanceof Date ? data.date.toISOString() : data.date.toString()) : '',
    readTime: data.readTime || stats.text,
    tags: data.tags || [],
    featuredImage: data.featuredImage || data.image || '',
  };

  // Generate TOC
  const toc: { id: string; text: string; level: number }[] = [];
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    let text = match[2];
    // Strip markdown formatting: bold (**text**), italic (*text*), and links [text](url)
    text = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/\[(.+?)\]\(.+?\)/g, '$1');
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    toc.push({ id, text, level });
  }

  // Extract FAQs from FAQ component
  const faqs: Array<{ question: string; answer: string }> = [];
  // Match <FAQ items={...} /> with flexible whitespace
  const faqRegex = /<FAQ\s+items=\{(\[[\s\S]*?\])\}\s*\/>/;
  const faqMatch = content.match(faqRegex);
  
  if (faqMatch) {
    try {
      // Extract the array content
      const arrayStr = faqMatch[1];
      // Parse each item with flexible whitespace handling
      const itemRegex = /\{\s*question:\s*"([^"]*)"\s*,\s*answer:\s*"([^"]*)"\s*\}/g;
      let itemMatch;
      while ((itemMatch = itemRegex.exec(arrayStr)) !== null) {
        faqs.push({
          question: itemMatch[1].trim(),
          answer: itemMatch[2].trim(),
        });
      }
    } catch (error) {
      // If parsing fails, just continue with empty FAQs
      console.error('Error parsing FAQs:', error);
    }
  }

  return { metadata, content, toc, faqs };
}

export function getAllBlogs(): BlogPostMetadata[] {
  const slugs = getBlogSlugs();
  const blogs = slugs
    .map((slug) => getBlogBySlug(slug).metadata)
    .sort((blog1, blog2) => (new Date(blog1.date) > new Date(blog2.date) ? -1 : 1));
  return blogs;
}

export const POSTS_PER_PAGE = 9;

export function getTotalPages(): number {
  const totalPosts = getBlogSlugs().length;
  return Math.ceil(totalPosts / POSTS_PER_PAGE);
}

export function getPaginatedBlogs(page: number): BlogPostMetadata[] {
  const allBlogs = getAllBlogs();
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  return allBlogs.slice(startIndex, endIndex);
}

