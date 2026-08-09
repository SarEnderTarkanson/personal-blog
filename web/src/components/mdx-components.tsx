import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  a: (props) => <a {...props} className="underline underline-offset-2" />,
};
