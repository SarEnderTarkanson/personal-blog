"use client";

import { useEffect, useState } from "react";
import { recordPostView } from "@/lib/api";

export function ViewCounter({ slug, initialCount }: { slug: string; initialCount: number | null }) {
  const [count, setCount] = useState<number | null>(initialCount);

  useEffect(() => {
    let cancelled = false;
    recordPostView(slug).then((result) => {
      if (!cancelled && result) setCount(result.count);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (count === null) return null;
  return <> · {count.toLocaleString()} views</>;
}
