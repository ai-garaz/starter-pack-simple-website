import { defineCollection, z } from "astro:content";

const multilangString = z.object({
  uni: z.string().optional(), // universal string for language agnostic content
  en: z.string().optional(), // english string
  sk: z.string().optional(), // slovak string
});

export type MultilangString = z.infer<typeof multilangString>;

const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    tags: z.array(z.string()),
    excerpt: z.string().optional(),
    featured_image: z.string().optional(),
    language: z.enum(["en", "sk"]).default("en"),
  }),
});

const tips = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    tags: z.array(z.string()),
    excerpt: z.string().optional(),
    featured_image: z.string().optional(),
    language: z.enum(["en", "sk"]).default("en"),
  }),
});

const heroes = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    background_image_desktop: z.string(),
    background_image_mobile: z.string(),
    language: z.enum(["en", "sk"]).default("en"),
  }),
});

const journey = defineCollection({
  type: "data",
  schema: z.object({
    location: multilangString,
    country: multilangString,
    date_from: z.coerce.date(),
    date_to: z.coerce.date(),
    description: multilangString,
    status: z.enum(["completed", "current", "planned", "to-be-decided"]),
    timeZone: z.string(),
  }),
});

export const collections = {
  posts,
  tips,
  heroes,
  journey,
};
