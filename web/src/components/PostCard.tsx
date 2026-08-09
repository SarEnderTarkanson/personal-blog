import Link from "next/link";
import type { PostSummary } from "@/lib/posts";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(
    new Date(date),
  );
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block py-6">
      <h2 className="text-lg font-medium group-hover:underline">{post.title}</h2>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">{post.description}</p>
      <p className="mt-2 text-xs text-black/40 dark:text-white/40">
        {formatDate(post.date)} · {post.readingTimeMinutes} min read
      </p>
    </Link>
  );
}
