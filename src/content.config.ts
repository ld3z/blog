import { defineCollection } from "astro:content";
import { metaLoader, pageLoader } from "@fumadocs/astro/loaders";
import { blogPageSchema } from "@fumapress/blog/schema";

export const collections = {
  blog: defineCollection({ loader: pageLoader("blog"), schema: blogPageSchema }),
  blogMeta: defineCollection({ loader: metaLoader("blog") }),
};
