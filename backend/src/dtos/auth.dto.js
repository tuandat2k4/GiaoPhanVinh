import { z } from "zod";

export const loginDto = z.object({
  email: z
    .string({ error: "Email là bắt buộc" })
    .trim()
    .toLowerCase()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email không đúng định dạng"),
  password: z
    .string({ error: "Mật khẩu là bắt buộc" })
    .min(1, "Mật khẩu là bắt buộc"),
  remember: z.boolean().optional(),
});

export const forgotPasswordDto = z.object({
  email: z
    .string({ error: "Email là bắt buộc" })
    .trim()
    .toLowerCase()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email không đúng định dạng"),
});

export const resetPasswordDto = z.object({
  email: z
    .string({ error: "Email là bắt buộc" })
    .trim()
    .toLowerCase()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email không đúng định dạng"),
  otp: z
    .string({ error: "Mã OTP là bắt buộc" })
    .length(6, "Mã OTP phải có đúng 6 chữ số")
    .regex(/^\d+$/, "Mã OTP chỉ gồm chữ số"),
  newPassword: z
    .string({ error: "Mật khẩu mới là bắt buộc" })
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

export class AuthResponseDto {
  constructor(user, accessToken = null) {
    this.id = user._id || user.id;
    this.name = user.name;
    this.email = user.email;
    this.phone = user.phone;
    this.role = user.role;
    this.status = user.status;
    this.avatar = user.avatar;
    this.last_login = user.last_login;
    this.created_at = user.created_at;

    if (accessToken) {
      this.accessToken = accessToken;
    }
  }
}
