const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type PostViewCount = {
  slug: string;
  count: number;
};

// The view counter is a non-essential widget: if the API is unreachable
// (e.g. a free-tier instance still cold-starting) the page must still render.
export async function getPostViews(slug: string): Promise<PostViewCount | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/posts/${slug}/views`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as PostViewCount;
  } catch {
    return null;
  }
}

export async function recordPostView(slug: string): Promise<PostViewCount | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/posts/${slug}/views`, {
      method: "POST",
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as PostViewCount;
  } catch {
    return null;
  }
}
