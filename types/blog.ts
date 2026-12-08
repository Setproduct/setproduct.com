import type { MDXRemoteSerializeResult } from "next-mdx-remote";

export type InlineCta = {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
};

export type BlogCategory = string;

export type AuthorLinks = {
  twitter?: string;
  linkedin?: string;
  website?: string;
  gumroad?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type HowToStep = {
  name: string;
  text: string;
  /** Optional absolute URL of the step (a live demo page, an anchor). */
  url?: string;
};

export type HowTo = {
  name: string;
  description?: string;
  steps: HowToStep[];
};

export type Author = {
  slug: string;
  name: string;
  avatar: string;
  role?: string;
  links?: AuthorLinks;
};

export type BlogFrontmatter = {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
  coverImage: string;
  thumbImage?: string;
  coverImageAlt?: string;
  tags?: string[];
  canonical?: string;
  category?: BlogCategory;
  subtitle?: string;
  metaTitle?: string;
  cardDescription?: string;
  inlineCta?: InlineCta;
  readingTimeText?: string;
  relatedSlugs?: string[];
  faq?: FaqItem[];
  /** Step list for HowTo JSON-LD. Optional; only posts that teach a sequence define it. */
  howTo?: HowTo;
  /** ISO date 'YYYY-MM' or 'YYYY-MM-DD' of the last content refresh. Drives the freshness signal in BlogHero/BlogMeta (rendering TODO Wave 5). */
  lastUpdated?: string;
  /**
   * Work in progress, shown to one reviewer instead of the whole audience.
   * The page is still built and reachable at its URL, but it disappears from
   * the blog listing, the home feed, the mega menu, search, related posts and
   * the sitemap, and it carries `noindex`. Remove the flag to publish.
   */
  draft?: boolean;
};

export type BlogHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPost = {
  frontmatter: BlogFrontmatter;
  mdxSource: MDXRemoteSerializeResult;
  readingTimeText: string;
  readingTimeMinutes: number;
  headings: BlogHeading[];
};

export type BlogPostMeta = {
  frontmatter: BlogFrontmatter;
  readingTimeText: string;
};
