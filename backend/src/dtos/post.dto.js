import { z } from "zod";
import { zShortString } from "../utils/zod.util.js";

const zDateNullable = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? null : v),
  z.union([z.null(), z.coerce.date()]),
);

const fields = {
  title: zShortString("Tiêu đề bài viết"),
  slug: zShortString("Slug"),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  image: z.string().trim().optional(),
  alt_text: z.string().optional(),
  category_id: z.coerce.number().int().positive().nullable().optional(),
  author: zShortString("Tác giả"),
  tags: z.string().optional(),
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  keywords: z.string().optional(),
  status: z.enum(["draft", "pending", "published"]).optional(),
  featured: z.boolean().optional(),
  show_home: z.boolean().optional(),
  allow_comment: z.boolean().optional(),
  published_at: zDateNullable.optional(),
};

export const createPostDto = z.object(fields);

export const updatePostDto = z.object(
  Object.fromEntries(
    Object.entries(fields).map(([key, schema]) => [key, schema.optional()]),
  ),
);

export const listPostQueryDto = z.object({
  status: z.enum(["draft", "pending", "published"]).optional(),
  category_id: z.string().optional(),
  slug: z.string().optional(),
  featured: z.enum(["true", "false"]).optional(),
  limit: z.coerce.number().int().positive().optional(),
  offset: z.coerce.number().int().min(0).optional(),
});
