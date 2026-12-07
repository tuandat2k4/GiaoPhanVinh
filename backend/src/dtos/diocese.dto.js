import { z } from "zod";
import { zShortString } from "../utils/zod.util.js";

const fields = {
  name: zShortString("Tên Giáo hạt"),
  slug: zShortString("Slug"),
  image: z.string().trim().optional(),
  status: z.enum(["active", "hidden"]).optional(),
};

export const createDioceseDto = z.object(fields);

export const updateDioceseDto = z.object(
  Object.fromEntries(
    Object.entries(fields).map(([key, schema]) => [key, schema.optional()]),
  ),
);
