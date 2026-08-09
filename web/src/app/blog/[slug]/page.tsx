import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getAllSlugs, getPost } from "@/lib/posts";
import { getPostViews } from "@/lib/api";
import { mdxComponents } from "@/components/mdx-components";
import { ViewCounter } from "@/components/ViewCounter";

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(
    new Date(date),
  );
}

export default async function BlogPostPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const views = await getPostViews(slug);

  return (
    <article className="mx-auto max-w-2xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">{post.title}</h1>
        <p className="mt-2 text-sm text-black/50 dark:text-white/50">
          {formatDate(post.date)} · {post.readingTimeMinutes} min read
          <ViewCounter slug={slug} initialCount={views?.count ?? null} />
        </p>
      </header>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: "github-dark" }]],
            },
          }}
        />
      </div>
    </article>
  );
}
