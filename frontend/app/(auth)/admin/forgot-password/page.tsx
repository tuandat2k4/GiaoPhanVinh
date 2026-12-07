import type { Metadata } from "next";

import ForgotPasswordForm from "@/components/admin/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Quên mật khẩu - Giáo Phận Vinh",
};

export const instant = false;

const ForgotPasswordPage = () => <ForgotPasswordForm />;

export default ForgotPasswordPage;
