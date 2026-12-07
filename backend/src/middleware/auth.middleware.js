import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { RES_CODE } from "../constants/responseCode.constant.js";
import { verifyAccessToken } from "../utils/verifyToken.js";

export const protect = async (req, res, next) => {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ")
    ? header.slice(7)
    : req.cookies?.accessToken;

  if (!token) {
    throw new ApiError(
      "Vui lòng đăng nhập để tiếp tục.",
      401,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  let decoded;

  try {
    decoded = verifyAccessToken(token);
  } catch {
    throw new ApiError(
      "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.",
      401,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  const admin = await User.findById(decoded.id).select(
    "-password -refreshToken -resetOtp -resetOtpExpire",
  );

  if (!admin) {
    throw new ApiError(
      "Tài khoản không còn tồn tại hoặc đã bị khoá.",
      401,
      RES_CODE.AUTH_NOT_FOUND,
    );
  }

  req.admin = admin;
  next();
};

export const restrictTo =
  (...allowedRoles) =>
  (req, res, next) => {
    if (!req.admin || !allowedRoles.includes(req.admin.role)) {
      throw new ApiError(
        "Bạn không có quyền thực hiện thao tác này.",
        403,
        RES_CODE.AUTH_UNAUTHORIZED,
      );
    }
    next();
  };
