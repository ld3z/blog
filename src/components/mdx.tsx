import defaultMdxComponents from "fumadocs-ui/mdx";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { Step, Steps } from "fumadocs-ui/components/steps";
import type { MDXComponents } from "mdx/types";

/** SVG produced from a Mermaid code block by Pele at build time. */
export function PeleDiagram({ html }: { html: string }) {
  return (
    <div
      className="my-6 overflow-x-auto [&_svg]:mx-auto [&_svg]:block"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default {
  ...defaultMdxComponents,
  ImageZoom,
  PeleDiagram,
  Accordion,
  Accordions,
  Step,
  Steps,
} satisfies MDXComponents;
