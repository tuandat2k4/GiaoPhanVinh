import { RES_CODE } from "../constants/responseCode.constant.js";

export const formatResponse = (code, message, data = {}) => ({
  success: code === 0,
  code,
  message,
  data,
});

export const ok = (res, message, data = {}) =>
  res.json(formatResponse(RES_CODE.SUCCESS, message, data));

export const fail = (res, statusCode, message, data = {}) =>
  res.status(statusCode).json(formatResponse(RES_CODE.FAIL, message, data));
