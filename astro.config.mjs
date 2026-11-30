// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { satteri } from "@astrojs/markdown-satteri";
import press from "@fumapress/astro";
import { peleMermaid } from "./src/plugins/pele-mermaid.ts";
import { remarkSteps } from "@fumadocs/satteri/remark-steps";
import { rehypeFigureCaption } from "./src/plugins/rehype-figure-caption.ts";
import { rehypeImageZoom } from "./src/plugins/rehype-image-zoom.ts";

export default defineConfig({
  // GitHub Pages project site: https://ld3z.github.io/blog/
  site: "https://ld3z.github.io",
  base: "/blog",
  // Fumapress reads math support from Astro's Sätteri processor
  markdown: {
    processor: satteri({ features: { math: true } }),
  },
  integrations: [
    press({
      components: "./src/components/mdx.tsx",
      // `### Heading [step]` and Mermaid diagrams rendered by Pele
      mdastPlugins: [remarkSteps(), peleMermaid],
      // captions and click-to-zoom images
      hastPlugins: [rehypeFigureCaption, rehypeImageZoom],
      collections: { blog: { dir: "content/blog" } },
      lastModified: true,
      includeProcessedMarkdown: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
