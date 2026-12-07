import { ZodError } from "zod";
import { RES_CODE } from "../constants/responseCode.constant.js";
import { formatResponse } from "../utils/response.util.js";

export const validateDto = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.parseAsync(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return res.status(400).json(
        formatResponse(RES_CODE.VALIDATION_ERROR, "Dữ liệu không hợp lệ", {
          errors,
        }),
      );
    }
    next(error);
  }
};

export const validateParamsDto = (schema) => async (req, res, next) => {
  try {
    req.params = await schema.parseAsync(req.params);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return res
        .status(400)
        .json(
          formatResponse(
            RES_CODE.VALIDATION_ERROR,
            "Tham số đường dẫn không hợp lệ",
            { errors },
          ),
        );
    }
    next(error);
  }
};

export const validateQueryDto = (schema) => async (req, res, next) => {
  try {
    req.validatedQuery = await schema.parseAsync(req.query);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return res
        .status(400)
        .json(
          formatResponse(
            RES_CODE.VALIDATION_ERROR,
            "Tham số truy vấn không hợp lệ",
            { errors },
          ),
        );
    }
    next(error);
  }
};
