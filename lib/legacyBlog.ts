import fs from 'fs';
import path from 'path';
import { getAllBlogs, BlogPostMetadata, AUTHOR_IMAGES } from './blog';

export interface LegacyBlogPost {
  id: string;
  title: string;
  slug: string;
  tags: string[];
  date: string;
  author: string;
  description: string;
  cover: string;
  link: string;
}

export interface UnifiedBlogPost extends BlogPostMetadata {
  isLegacy?: boolean;
  link?: string;
  category?: string; // Grouped category
}

const CATEGORY_MAP: Record<string, string[]> = {
  "Digital Credentials & Badges": ["Digital Certificates", "Digital Badges", "Open Badges", "Physical Certificates", "Credentials", "Verifiable Credentials", "Certificate Types"],
  "EdTech & LMS": ["LMS", "E-Learning", "EdTech", "Online Learning", "Micro-credentials", "Higher Education", "Continuing Education", "Education", "Courses", "Training", "Zoom", "Webinar"],
  "HR & Training": ["HR", "Career", "Technical Skills", "Workplace success", "Upskill job readiness", "Talent Acquisition", "Talent Retention", "Employee Recognition", "Employee Benefits"],
  "Marketing & Growth": ["Marketing", "DigitalMarketing", "SocialMediaMarketing", "Growth Hacking", "Growth Hacker", "Community", "Associations"],
  "Tech & AI": ["AI", "Tech", "Artificial Intelligence", "AI Content Generator", "Tech tools", "Automation", "AWS", "Google Cloud", "Cloud Certifications"],
  "Alternatives & Comparisons": ["Comparison", "best alternative", "Credly Alternatives", "Accredible Alternatives", "Credly vs Accredible"]
};

export function getGroupedCategory(tags: string[]): string {
  if (!tags || tags.length === 0) return "General";
  
  for (const [category, mappedTags] of Object.entries(CATEGORY_MAP)) {
    if (tags.some(tag => mappedTags.some(m => tag.toLowerCase().includes(m.toLowerCase())))) {
      return category;
    }
  }
  return "General";
}

export function getLegacyBlogs(): LegacyBlogPost[] {
  const legacyPath = path.join(process.cwd(), 'pages/blog/legacy-parsed.json');
  if (!fs.existsSync(legacyPath)) {
    return [];
  }
  const fileContents = fs.readFileSync(legacyPath, 'utf8');
  return JSON.parse(fileContents);
}

export function getAllUnifiedBlogs(): UnifiedBlogPost[] {
  const localBlogs = getAllBlogs().map(blog => ({
    ...blog,
    isLegacy: false,
    link: `/blog/${blog.slug}`,
    category: getGroupedCategory(blog.tags)
  }));

  const legacyBlogs: UnifiedBlogPost[] = getLegacyBlogs().map(blog => ({
    slug: blog.slug,
    title: blog.title || '',
    description: blog.description || '',
    author: blog.author || '',
    authorImage: AUTHOR_IMAGES[blog.author || ''] || 'https://image.lexica.art/md2/a9bf7b9c-14c4-4a75-a496-acbd7d8649e2',
    date: blog.date || '',
    readTime: '5 min read', // Default for legacy
    tags: blog.tags || [],
    featuredImage: blog.cover || '',
    isLegacy: true,
    link: blog.link,
    category: getGroupedCategory(blog.tags)
  }));

  const allBlogs = [...localBlogs, ...legacyBlogs].sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(a.date) > new Date(b.date) ? -1 : 1;
  });

  return allBlogs;
}

export function getBlogsByCategory(): Record<string, UnifiedBlogPost[]> {
  const blogs = getAllUnifiedBlogs();
  const grouped: Record<string, UnifiedBlogPost[]> = {};
  
  blogs.forEach(blog => {
    const cat = blog.category || "General";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(blog);
  });
  
  return grouped;
}
