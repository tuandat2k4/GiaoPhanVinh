import crypto from "crypto";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { RES_CODE } from "../constants/responseCode.constant.js";
import { comparePassword, hashPassword, hashToken } from "../utils/bcrypt.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";
import { verifyRefreshToken } from "../utils/verifyToken.js";
import sendEmail from "../utils/sendEmail.js";

const OTP_EXPIRE_MS = 5 * 60 * 1000;

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await comparePassword(password, user.password))) {
    throw new ApiError(
      "Email hoặc mật khẩu không đúng.",
      401,
      RES_CODE.AUTH_INVALID_CREDENTIALS,
    );
  }

  if (user.status === "locked") {
    throw new ApiError(
      "Tài khoản đã bị khoá. Vui lòng liên hệ quản trị viên.",
      403,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  if (user.status === "pending") {
    throw new ApiError(
      "Tài khoản đang chờ xác nhận.",
      403,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await User.updateOne(
    { _id: user._id },
    { $set: { refreshToken: hashToken(refreshToken), last_login: new Date() } },
  );

  return { user, accessToken, refreshToken };
};

export const refresh = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(
      "Refresh token là bắt buộc.",
      400,
      RES_CODE.VALIDATION_ERROR,
    );
  }

  let decoded;

  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new ApiError(
      "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.",
      401,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  const user = await User.findById(decoded.id);

  if (!user || user.refreshToken !== hashToken(refreshToken)) {
    throw new ApiError(
      "Refresh token không hợp lệ hoặc đã được dùng lại.",
      401,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  if (user.status === "locked") {
    throw new ApiError(
      "Tài khoản đã bị khoá.",
      403,
      RES_CODE.AUTH_UNAUTHORIZED,
    );
  }

  const accessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);

  await User.updateOne(
    { _id: user._id },
    { $set: { refreshToken: hashToken(newRefreshToken) } },
  );

  return { user, accessToken, refreshToken: newRefreshToken };
};


export const logout = async (refreshToken) => {
  if (!refreshToken) return true;

  try {
    const decoded = verifyRefreshToken(refreshToken);
    await User.updateOne({ _id: decoded.id }, { $set: { refreshToken: "" } });
  } catch {
  }

  return true;
};
export const me = async (userId) => {
  const user = await User.findOne({ _id: userId });

  if (!user) {
    throw new ApiError(
      "Không tìm thấy tài khoản.",
      401,
      RES_CODE.AUTH_NOT_FOUND,
    );
  }

  return user;
};

export const forgotPassword = async ({ email }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(
      "Không tìm thấy tài khoản với email này.",
      404,
      RES_CODE.AUTH_NOT_FOUND,
    );
  }

  const otp = crypto.randomInt(100000, 999999).toString();

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        resetOtp: hashToken(otp),
        resetOtpExpire: new Date(Date.now() + OTP_EXPIRE_MS),
      },
    },
  );

  try {
    await sendEmail({
      email: user.email,
      subject: "[Giáo phận Vinh] - Mã đặt lại mật khẩu",
      message: `Mã đặt lại mật khẩu của bạn là: ${otp}. Mã này có hiệu lực trong 5 phút.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #087f83; text-align: center;">Đặt lại mật khẩu</h2>
          <p>Xin chào <strong>${user.name}</strong>,</p>
          <p>Bạn vừa yêu cầu đặt lại mật khẩu cho tài khoản quản trị Giáo phận Vinh.</p>
          <div style="background-color: #e7f4f3; padding: 15px; text-align: center; margin: 20px 0; border-radius: 5px;">
            <span style="font-size: 28px; font-weight: bold; letter-spacing: 5px; color: #06696d;">${otp}</span>
          </div>
          <p style="color: #777; font-size: 14px;"><em>* Mã này có hiệu lực trong <strong>5 phút</strong>. Không chia sẻ mã này với bất kỳ ai.</em></p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #aaa; text-align: center;">Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.</p>
        </div>
      `,
    });
  } catch (error) {
    await User.updateOne(
      { _id: user._id },
      { $set: { resetOtp: "", resetOtpExpire: null } },
    );

    throw new ApiError(
      "Không gửi được email lúc này. Vui lòng thử lại sau hoặc liên hệ quản trị viên.",
      500,
      RES_CODE.EMAIL_SEND_ERROR,
    );
  }

  return { message: "Mã OTP đã được gửi tới email của bạn." };
};

export const resetPassword = async ({ email, otp, newPassword }) => {
  const user = await User.findOne({
    email,
    resetOtp: hashToken(otp),
    resetOtpExpire: { $gt: new Date() },
  });

  if (!user) {
    throw new ApiError(
      "Mã OTP không đúng hoặc đã hết hạn.",
      400,
      RES_CODE.VALIDATION_ERROR,
    );
  }

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        password: await hashPassword(newPassword),
        resetOtp: "",
        resetOtpExpire: null,
        refreshToken: "",
      },
    },
  );

  return {
    message: "Đặt lại mật khẩu thành công. Bạn có thể đăng nhập lại.",
  };
};
