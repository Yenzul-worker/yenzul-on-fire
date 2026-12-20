import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-12 mb-4 font-display text-4xl uppercase text-wine">{children}</h2>
  ),
  p: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}