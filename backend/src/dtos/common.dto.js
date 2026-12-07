import { z } from "zod";

export const idParamDto = (fieldName = "ID") =>
  z.object({
    id: z.coerce.number().int().positive(`${fieldName} không hợp lệ`),
  });
