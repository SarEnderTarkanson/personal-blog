import Link from "next/link";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-6">
        <Link href="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav className="flex gap-6 text-sm text-black/70 dark:text-white/70">
          <Link href="/blog" className="hover:text-black dark:hover:text-white">
            Blog
          </Link>
          <Link href="/about" className="hover:text-black dark:hover:text-white">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
