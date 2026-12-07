"use client";

import { useState } from "react";
import Link from "next/link";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import { useToast } from "@/components/admin/ui/ToastProvider";
import { emailPattern } from "@/data/admin/auth.data";
import { authApi } from "@/services/api/auth";

const ForgotPasswordForm = () => {
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const checkEmail = (value: string) => {
    if (!value.trim()) return "Vui lòng nhập email.";
    if (!emailPattern.test(value.trim())) return "Email không đúng định dạng.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const message = checkEmail(email);
    setError(message);
    if (message) return;

    setLoading(true);

    try {
      await authApi.forgotPassword(email.trim());
      setSent(true);
      toast.success("Mã OTP đã được gửi tới email của bạn.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Không gửi được yêu cầu. Vui lòng thử lại.",
      );
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="animate-scale-in rounded-xl border border-green-200 bg-green-50 px-4 py-4">
        <FaCheckCircle className="text-lg text-[#159768]" />
        <p className="mt-2 mb-0 text-sm font-semibold text-admin-ink">
          Đã gửi yêu cầu thành công.
        </p>
        <p className="mt-1 mb-0 text-sm text-admin-muted">
          Mã OTP 6 số đã được gửi tới{" "}
          <b className="text-admin-ink">{email.trim()}</b>. Mã có hiệu lực trong
          5 phút.
        </p>
        <Link
          href={`/admin/reset-password?email=${encodeURIComponent(email.trim())}`}
          className="mt-3 inline-block text-sm font-semibold text-admin-teal no-underline hover:underline"
        >
          Nhập mã OTP
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="animate-fade-in-up">
      <h1 className="m-0 text-2xl font-extrabold text-admin-ink">
        Quên mật khẩu?
      </h1>
      <p className="mt-2 mb-7 text-sm text-admin-muted">
        Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu.
      </p>

      <FormField label="Email" required error={error}>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(checkEmail(e.target.value));
          }}
          onBlur={() => setError(checkEmail(email))}
          placeholder="Nhập email của bạn"
          autoComplete="email"
          className={
            "h-11 w-full rounded-lg border bg-white px-3 text-sm text-admin-ink transition-colors placeholder:text-gray-400 outline-none focus:border-admin-teal focus:ring-2 focus:ring-admin-teal/20 " +
            (error ? "border-red-400" : "border-admin-line")
          }
        />
      </FormField>

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        className="mt-6 w-full justify-center !h-11"
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin" />
            Đang gửi...
          </>
        ) : (
          "Gửi yêu cầu"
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

export default ForgotPasswordForm;
