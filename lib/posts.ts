import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingMinutes: number;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

function readPostFile(slug: string): { data: matter.GrayMatterFile<string>; raw: string } {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  const raw = fs.readFileSync(filePath, "utf8");
  return { data: matter(raw), raw };
}

function toMeta(slug: string, data: matter.GrayMatterFile<string>, raw: string): PostMeta {
  const frontmatter = data.data as { title: string; date: string; summary: string; tags?: string[] };
  return {
    slug,
    title: frontmatter.title,
    date: frontmatter.date,
    summary: frontmatter.summary,
    tags: frontmatter.tags ?? [],
    readingMinutes: Math.max(1, Math.round(readingTime(raw).minutes)),
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));

  const posts = slugs.map((slug) => {
    const { data, raw } = readPostFile(slug);
    return toMeta(slug, data, raw);
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const { data, raw } = readPostFile(slug);
  const meta = toMeta(slug, data, raw);

  const processed = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(data.content);

  return {
    ...meta,
    contentHtml: processed.toString(),
  };
}
