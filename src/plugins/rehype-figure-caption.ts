import { defineHastPlugin } from "satteri";
import type { Element, Text } from "hast";

/**
 * Turn a Markdown image title into a figure caption:
 *
 *   ![alt](/image.png "Caption")
 *
 * becomes a `<figure>` with the image and a `<figcaption>`.
 */
export const rehypeFigureCaption = defineHastPlugin({
  name: "rehype-figure-caption",
  element: {
    filter: ["p"],
    visit(node, ctx) {
      // Markdown wraps an image in a paragraph. Handle it there so the
      // paragraph can be replaced with valid `<figure>` markup.
      const index = node.children.findIndex(
        (child) =>
          child.type === "element" &&
          child.tagName === "img" &&
          typeof child.properties?.title === "string" &&
          child.properties.title.trim() !== "",
      );
      if (index < 0) return;

      const children = node.children;
      if (
        !children.every(
          (child, i) =>
            i === index ||
            (child.type === "text" && child.value.trim() === ""),
        )
      )
        return;

      const image = children[index] as Element;
      // Keep `title` on the image: ImageZoom uses it as the lightbox caption.
      const title = image.properties?.title as string;

      const existing = image.properties?.className as
        | string[]
        | string
        | undefined;
      const imageClasses = Array.isArray(existing)
        ? existing.map(String)
        : existing
          ? existing.split(/\s+/)
          : [];
      ctx.setProperty(image, "className", [...imageClasses, "mx-auto"]);

      ctx.replaceNode(node, {
        type: "element",
        tagName: "figure",
        properties: { className: ["my-6", "text-center"] },
        children: [
          image,
          {
            type: "element",
            tagName: "figcaption",
            properties: {
              className: [
                "mt-2",
                "text-center",
                "text-sm",
                "text-fd-muted-foreground",
              ],
            },
            children: [{ type: "text", value: title } as Text],
          },
        ],
      });
    },
  },
});
