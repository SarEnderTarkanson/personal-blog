import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  published: boolean;
};

export type PostSummary = PostFrontmatter & {
  slug: string;
  readingTimeMinutes: number;
};

export type Post = PostSummary & {
  content: string;
};

function readPostFile(slug: string): { frontmatter: PostFrontmatter; content: string } {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return { frontmatter: data as PostFrontmatter, content };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getAllPosts(): PostSummary[] {
  return getAllSlugs()
    .map((slug) => {
      const { frontmatter, content } = readPostFile(slug);
      return {
        slug,
        ...frontmatter,
        readingTimeMinutes: Math.max(1, Math.ceil(readingTime(content).minutes)),
      };
    })
    .filter((post) => post.published)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | null {
  try {
    const { frontmatter, content } = readPostFile(slug);
    if (!frontmatter.published) return null;
    return {
      slug,
      ...frontmatter,
      content,
      readingTimeMinutes: Math.max(1, Math.ceil(readingTime(content).minutes)),
    };
  } catch {
    return null;
  }
}
