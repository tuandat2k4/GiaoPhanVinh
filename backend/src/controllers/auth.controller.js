import * as service from "../services/auth.service.js";
import { ok, fail } from "../utils/response.util.js";
import { AuthResponseDto } from "../dtos/auth.dto.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};

const ACCESS_MAX_AGE = 15 * 60 * 1000;
const REFRESH_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const setTokens = (res, accessToken, refreshToken, remember) => {
  res.cookie("accessToken", accessToken, {
    ...COOKIE_OPTIONS,
    maxAge: ACCESS_MAX_AGE,
  });

  res.cookie("refreshToken", refreshToken, {
    ...COOKIE_OPTIONS,
    maxAge: remember ? REFRESH_MAX_AGE : undefined,
  });
};

export const login = async (req, res) => {
  const { user, accessToken, refreshToken } = await service.login(req.body);

  setTokens(res, accessToken, refreshToken, req.body.remember);

  return ok(
    res,
    "Đăng nhập thành công",
    new AuthResponseDto(user, accessToken),
  );
};

export const refresh = async (req, res) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    return fail(
      res,
      401,
      "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.",
    );
  }

  const { user, accessToken, refreshToken } = await service.refresh(token);

  setTokens(res, accessToken, refreshToken, true);

  return ok(res, "Làm mới phiên đăng nhập thành công", {
    accessToken,
    user: new AuthResponseDto(user),
  });
};

export const logout = async (req, res) => {
  await service.logout(req.cookies?.refreshToken);

  res.clearCookie("accessToken", { ...COOKIE_OPTIONS });
  res.clearCookie("refreshToken", { ...COOKIE_OPTIONS });

  return ok(res, "Đã đăng xuất");
};

export const me = async (req, res) => {
  const user = await service.me(req.admin._id);
  return ok(
    res,
    "Lấy thông tin người dùng thành công",
    new AuthResponseDto(user),
  );
};

export const forgotPassword = async (req, res) => {
  const data = await service.forgotPassword(req.body);
  return ok(res, data.message);
};

export const resetPassword = async (req, res) => {
  const data = await service.resetPassword(req.body);
  return ok(res, data.message);
};
