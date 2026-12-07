import type { Metadata } from "next";

import ResetPasswordForm from "@/components/admin/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu - Giáo Phận Vinh",
};

export const instant = false;

const ResetPasswordPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) => {
  const { email = "" } = await searchParams;

  return <ResetPasswordForm email={email} />;
};

export default ResetPasswordPage;
