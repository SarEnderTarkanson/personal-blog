import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-2xl flex-col gap-2 px-4 py-8 text-sm text-black/60 dark:text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex gap-4">
          <a href={site.github} className="hover:text-black dark:hover:text-white">
            GitHub
          </a>
          {site.linkedin && (
            <a href={site.linkedin} className="hover:text-black dark:hover:text-white">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
