import { defineHastPlugin } from "satteri";
import type { Element } from "hast";

function attribute(name: string, value: unknown) {
  if (value === undefined || value === null) return null;
  const text = Array.isArray(value)
    ? value.map(String).join(" ")
    : String(value);
  return { type: "mdxJsxAttribute", name, value: text };
}

/**
 * Fumapress renders Markdown `<img>` elements as static Astro slots, so an
 * `img` entry in the MDX components module never reaches them. Turn them into
 * an ImageZoom island instead, which adds click-to-zoom and a lightbox.
 */
export const rehypeImageZoom = defineHastPlugin({
  name: "rehype-image-zoom",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const properties = node.properties;
      const src = properties?.src;
      if (typeof src !== "string" || src === "") return;

      const attributes = [
        attribute("src", src),
        attribute("alt", properties?.alt),
        attribute("title", properties?.title),
        attribute("width", properties?.width),
        attribute("height", properties?.height),
        attribute("className", properties?.className),
      ].filter((item) => item !== null);

      ctx.replaceNode(node, {
        type: "mdxJsxTextElement",
        name: "ImageZoom",
        attributes,
        children: [],
      } as unknown as Element);
    },
  },
});
