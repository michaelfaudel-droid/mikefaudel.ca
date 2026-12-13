import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      // Product or project name, shown above the headline (e.g. "Component Collections").
      name: z.string().optional(),
      // The page headline: what the work achieved, not just what it was.
      title: z.string(),
      // One line under the headline saying why the work mattered.
      subtitle: z.string().optional(),
      // Short phrases a scanner should catch, shown as chips under the headline.
      tags: z.array(z.string()).default([]),
      cardTitle: z.string(),
      summary: z.string(),
      company: z.string(),
      role: z.string(),
      duration: z.string(),
      cover: image(),
      coverAlt: z.string(),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      tint: z.enum(["blue", "purple", "green", "brown", "red"]).default("blue"),
      glow: z.enum(["green", "orange", "blue"]).default("blue"),
      order: z.number(),
      featured: z.boolean().default(true),
      // A draft shared by link for feedback: left off Home and Work, out of the
      // sitemap and search, with a banner. Its file name must end in "-draft".
      hidden: z.boolean().default(false),
    }),
});

export const collections = { work };
