import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { createPress } from "@fumapress/astro/config";
import { blogPlugin } from "@fumapress/blog";

export default createPress({
  blog: toFumadocsSource(await getCollection("blog"), await getCollection("blogMeta")),
})
  .plugins(
    blogPlugin({
      source: "blog",
      // the blog is the whole site: index at `/`, tags at `/tags`
      paths: { index: "/", tags: "/tags" },
      authors: {
        ld3z: {
          name: "ld3z",
          url: "https://github.com/ld3z",
          image: "https://github.com/ld3z.png",
        },
      },
    }),
  )
  .config({
    site: {
      name: "Blog",
      git: {
        user: "ld3z",
        repo: "blog",
        branch: "main",
      },
    },
  });
