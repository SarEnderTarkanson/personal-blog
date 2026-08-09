import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">About</h1>
      <div className="prose prose-neutral dark:prose-invert mt-6 max-w-none">
        <p>
          Short bio goes here — who you are, what you build, and what this
          site is for.
        </p>
        <p>
          Find me on{" "}
          <a href={site.github}>GitHub</a> or{" "}
          <a href={site.linkedin}>LinkedIn</a>.
        </p>
      </div>
    </div>
  );
}
