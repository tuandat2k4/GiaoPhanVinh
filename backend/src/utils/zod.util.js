import { z } from "zod";

export const zRequiredString = (fieldName) =>
  z.string({ error: `${fieldName} là bắt buộc` }).trim();

export const zShortString = (fieldName, min = 2) =>
  zRequiredString(fieldName).min(
    min,
    `${fieldName} phải có ít nhất ${min} ký tự`,
  );
