import { z } from "zod";
import { zShortString } from "../utils/zod.util.js";

const fields = {
  name: zShortString("Tên chuyên mục"),
  slug: zShortString("Slug"),
  parent_id: z.coerce.number().int().positive().nullable().optional(),
  status: z.enum(["active", "hidden"]).optional(),
  sort_order: z.coerce.number().int().optional(),
  image: z.string().trim().optional(),
  description: z.string().optional(),
  show_in_menu: z.boolean().optional(),
  featured: z.boolean().optional(),
};

export const createCategoryDto = z.object(fields);

export const updateCategoryDto = z.object(
  Object.fromEntries(
    Object.entries(fields).map(([key, schema]) => [key, schema.optional()]),
  ),
);

export const listCategoryQueryDto = z.object({
  status: z.enum(["active", "hidden"]).optional(),
  show_in_menu: z.enum(["true", "false"]).optional(),
  parent_id: z.string().optional(),
});
