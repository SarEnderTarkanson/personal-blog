import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { site } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">{site.name}</h1>
      <p className="mt-3 text-black/70 dark:text-white/70">{site.description}</p>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-sm font-medium uppercase tracking-wide text-black/50 dark:text-white/50">
          Recent posts
        </h2>
        <Link href="/blog" className="text-sm hover:underline">
          View all
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="mt-6 text-black/60 dark:text-white/60">No posts yet.</p>
      ) : (
        <div className="mt-2 divide-y divide-black/10 dark:divide-white/10">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
