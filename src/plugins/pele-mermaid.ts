import { defineMdastPlugin } from "satteri";
import { render } from "pele";

let diagramId = 0;
const FONT_FAMILY = '"Allo", system-ui, sans-serif';

/**
 * Render Mermaid code blocks to SVG at compile time with Pele. Only the SVG
 * markup reaches the browser; Pele itself is never shipped to the client.
 */
export const peleMermaid = defineMdastPlugin({
  name: "pele-mermaid",
  code(node, ctx) {
    if (node.lang !== "mermaid" || !node.value) return;

    const { svg } = render(node.value, {
      idPrefix: `blog-diagram-${diagramId++}`,
      fontFamily: FONT_FAMILY,
    });

    ctx.replaceNode(node, {
      type: "mdxJsxFlowElement",
      name: "PeleDiagram",
      attributes: [{ type: "mdxJsxAttribute", name: "html", value: svg }],
      children: [],
    });
  },
});
