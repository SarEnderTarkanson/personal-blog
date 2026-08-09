---
name: new-post
description: Use when the user wants to add, draft, or publish a new blog post on this site.
---

Publishing a post on this blog is a git operation, not a CMS operation:
content lives in `web/content/posts/*.mdx` and ships through the normal PR
workflow.

## Steps

1. Create a feature branch: `git checkout -b post/<slug>`.
2. Add `web/content/posts/<slug>.mdx` with frontmatter matching
   `PostFrontmatter` in `web/src/lib/posts.ts`:
   ```yaml
   ---
   title: "..."
   description: "..."
   date: "YYYY-MM-DD"
   tags: ["..."]
   published: true
   ---
   ```
   Use `published: false` to commit a draft without it appearing on the site
   or in `getAllPosts()`.
3. Write the body in MDX below the frontmatter.
4. Run `npm run build` in `/web` locally to confirm the post renders
   (catches broken frontmatter or MDX syntax before CI does).
5. Commit with a Conventional Commit message, e.g.
   `git commit -m "docs: add post on <topic>"`.
6. Open a PR, let CI (lint/typecheck/build) pass, merge.

No backend, database, or admin auth involved — the API only tracks view
counts for existing posts, it does not store post content.
