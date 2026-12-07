import type { Metadata } from "next";

import AdminLoginForm from "@/components/admin/auth/AdminLoginForm";

export const metadata: Metadata = {
  title: "Đăng nhập - Giáo Phận Vinh",
};

export const instant = false;

const LoginPage = () => <AdminLoginForm />;

export default LoginPage;
