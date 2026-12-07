import { RES_CODE } from "../constants/responseCode.constant.js";
import { formatResponse } from "../utils/response.util.js";

export const notFound = (req, res, next) => {
  res
    .status(404)
    .json(
      formatResponse(
        RES_CODE.FAIL,
        `API Endpoint Not Found: ${req.originalUrl}`,
      ),
    );
};

export const errorHandler = (err, req, res, next) => {
  if (err.code === 11000) {
    return res
      .status(409)
      .json(
        formatResponse(
          RES_CODE.DUPLICATE,
          "Dữ liệu đã tồn tại, vui lòng dùng giá trị khác.",
        ),
      );
  }

  const statusCode = err.statusCode || 500;
  const code = err.responseCode ?? RES_CODE.FAIL;

  const errorData =
    process.env.NODE_ENV === "development" && err.stack
      ? { stack: err.stack }
      : {};

  res
    .status(statusCode)
    .json(
      formatResponse(code, err.message || "Internal Server Error", errorData),
    );
};
