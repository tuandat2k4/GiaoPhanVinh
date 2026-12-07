"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaSpinner } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import { useToast } from "@/components/admin/ui/ToastProvider";
import { authApi } from "@/services/api/auth";

import PasswordInput from "./PasswordInput";

const ResetPasswordForm = ({ email }: { email: string }) => {
  const router = useRouter();
  const toast = useToast();

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{
    otp?: string;
    password?: string;
    confirm?: string;
  }>({});
  const [loading, setLoading] = useState(false);

  const checkOtp = (value: string) => {
    if (!value.trim()) return "Vui lòng nhập mã OTP.";
    if (!/^\d{6}$/.test(value.trim())) return "Mã OTP phải gồm 6 chữ số.";
    return "";
  };

  const checkPassword = (value: string) => {
    if (!value) return "Vui lòng nhập mật khẩu mới.";
    if (value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const otpError = checkOtp(otp);
    const passwordError = checkPassword(password);
    const confirmError = !confirm
      ? "Vui lòng xác nhận mật khẩu."
      : confirm !== password
        ? "Mật khẩu xác nhận không khớp."
        : "";

    setErrors({
      otp: otpError || undefined,
      password: passwordError || undefined,
      confirm: confirmError || undefined,
    });

    if (otpError || passwordError || confirmError) return;

    setLoading(true);

    try {
      await authApi.resetPassword({
        email,
        otp: otp.trim(),
        newPassword: password,
      });

      toast.success("Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.");
      router.push("/admin/login");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Đặt lại mật khẩu thất bại.",
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="animate-fade-in-up">
      <h1 className="m-0 text-2xl font-extrabold text-admin-ink">
        Đặt lại mật khẩu
      </h1>
      <p className="mt-2 mb-7 text-sm text-admin-muted">
        Nhập mã OTP đã gửi tới <b className="text-admin-ink">{email}</b> và mật
        khẩu mới.
      </p>

      <div className="flex flex-col gap-5">
        <FormField label="Mã OTP" required error={errors.otp}>
          <input
            id="otp"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={otp}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setOtp(value);
              if (errors.otp)
                setErrors((prev) => ({
                  ...prev,
                  otp: checkOtp(value) || undefined,
                }));
            }}
            placeholder="Nhập mã 6 chữ số"
            className={
              "h-11 w-full rounded-lg border bg-white px-3 text-sm tracking-[0.3em] text-admin-ink transition-colors placeholder:tracking-normal placeholder:text-gray-400 outline-none focus:border-admin-teal focus:ring-2 focus:ring-admin-teal/20 " +
              (errors.otp ? "border-red-400" : "border-admin-line")
            }
          />
        </FormField>

        <FormField label="Mật khẩu mới" required error={errors.password}>
          <PasswordInput
            id="password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              if (errors.password)
                setErrors((prev) => ({
                  ...prev,
                  password: checkPassword(value) || undefined,
                }));
            }}
            placeholder="Nhập mật khẩu mới"
            invalid={Boolean(errors.password)}
          />
        </FormField>

        <FormField label="Xác nhận mật khẩu" required error={errors.confirm}>
          <PasswordInput
            id="confirm"
            value={confirm}
            onChange={(value) => {
              setConfirm(value);
              if (errors.confirm)
                setErrors((prev) => ({
                  ...prev,
                  confirm:
                    (value
                      ? checkPassword(value)
                      : "Vui lòng xác nhận mật khẩu.") || undefined,
                }));
            }}
            placeholder="Nhập lại mật khẩu mới"
            invalid={Boolean(errors.confirm)}
          />
        </FormField>
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        className="mt-6 w-full justify-center h-11"
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin" />
            Đang xử lý...
          </>
        ) : (
          "Đặt lại mật khẩu"
        )}
      </Button>

      <p className="mt-6 mb-0 text-center text-sm text-admin-muted">
        <Link
          href="/admin/login"
          className="font-semibold text-admin-teal no-underline hover:underline"
        >
          Quay lại đăng nhập
        </Link>
      </p>
    </form>
  );
};

export default ResetPasswordForm;
