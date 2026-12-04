import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  cover?: string;
  draft?: boolean;
  readingTime: number;
};

export type Post = PostMeta & { content: string };

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");
const isProd = process.env.NODE_ENV === "production";

function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function getPosts(locale: Locale): PostMeta[] {
  const dir = path.join(BLOG_DIR, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => getPost(locale, file.replace(/\.mdx$/, "")))
    .filter((p): p is Post => p !== null)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(locale: Locale, slug: string): Post | null {
  const file = path.join(BLOG_DIR, locale, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  // Les brouillons ne sont jamais publiés en production.
  if (data.draft && isProd) return null;
  return {
    slug,
    title: data.title,
    description: data.description ?? "",
    date: data.date,
    category: data.category ?? "",
    cover: data.cover,
    draft: Boolean(data.draft),
    readingTime: readingTime(content),
    content,
  };
}
