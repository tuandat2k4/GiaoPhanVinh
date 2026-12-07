"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaSpinner } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import { useToast } from "@/components/admin/ui/ToastProvider";
import { emailPattern, MIN_PASSWORD } from "@/data/admin/auth.data";
import { authApi } from "@/api/auth";
import PasswordInput from "./PasswordInput";

type Errors = {
  email?: string;
  password?: string;
};

const AdminLoginForm = () => {
  const router = useRouter();
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const checkEmail = (value: string) => {
    if (!value.trim()) return "Vui lòng nhập email.";
    if (!emailPattern.test(value.trim())) return "Email không đúng định dạng.";
    return "";
  };

  const checkPassword = (value: string) => {
    if (!value) return "Vui lòng nhập mật khẩu.";
    if (value.length < MIN_PASSWORD)
      return `Mật khẩu phải có ít nhất ${MIN_PASSWORD} ký tự.`;
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailError = checkEmail(email);
    const passwordError = checkPassword(password);

    setErrors({
      email: emailError || undefined,
      password: passwordError || undefined,
    });

    if (emailError || passwordError) return;

    setLoading(true);

    try {
      const result = await authApi.login({
        email: email.trim(),
        password,
        remember,
      });

      toast.success(`Đăng nhập thành công. Xin chào ${result.name}!`);
      router.push("/admin");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Đăng nhập thất bại.",
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="animate-fade-in-up">
      <h1 className="m-0 text-2xl font-extrabold text-admin-ink">Đăng nhập</h1>
      <p className="mt-2 mb-7 text-sm text-admin-muted">
        Vui lòng đăng nhập để tiếp tục.
      </p>

      <div className="flex flex-col gap-5">
        
        <FormField label="Email" required error={errors.email}>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email)
                setErrors((prev) => ({
                  ...prev,
                  email: checkEmail(e.target.value) || undefined,
                }));
            }}
            onBlur={() =>
              setErrors((prev) => ({
                ...prev,
                email: checkEmail(email) || undefined,
              }))
            }
            placeholder="Nhập email của bạn"
            autoComplete="email"
            className={
              "h-11 w-full rounded-lg border bg-white px-3 text-sm text-admin-ink transition-colors placeholder:text-gray-400 outline-none focus:border-admin-teal focus:ring-2 focus:ring-admin-teal/20 " +
              (errors.email ? "border-red-400" : "border-admin-line")
            }
          />
        </FormField>

        
        <FormField label="Mật khẩu" required error={errors.password}>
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
            onBlur={() =>
              setErrors((prev) => ({
                ...prev,
                password: checkPassword(password) || undefined,
              }))
            }
            placeholder="Nhập mật khẩu"
            invalid={Boolean(errors.password)}
          />
        </FormField>
      </div>

      
      <div className="mt-5 flex items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-admin-muted">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 accent-admin-teal"
          />
          Ghi nhớ đăng nhập
        </label>

        <Link
          href="/admin/forgot-password"
          className="text-sm font-semibold text-admin-teal no-underline hover:underline"
        >
          Quên mật khẩu?
        </Link>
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
            Đang đăng nhập...
          </>
        ) : (
          "Đăng nhập"
        )}
      </Button>

      
      <p className="mt-6 mb-0 text-center text-sm text-admin-muted">
        <Link
          href="/"
          className="font-semibold text-admin-muted no-underline hover:text-admin-teal"
        >
          Quay lại trang chủ
        </Link>
      </p>
    </form>
  );
};

export default AdminLoginForm;
