import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Roboto } from "next/font/google";

import Sidebar from "@/components/admin/layout/Sidebar";
import Topbar from "@/components/admin/layout/Topbar";
import { AuthProvider } from "@/components/admin/auth/AuthProvider";
import { ToastProvider } from "@/components/admin/ui/ToastProvider";
import type { AuthUser } from "@/services/api/auth";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "CMS Admin",
};

export const instant = false;

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"
).replace(/\/$/, "");

const AdminLayout = async ({ children }: LayoutProps<"/">) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    redirect("/admin/login");
  }

  const res = await fetch(`${API_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) {
    redirect("/admin/login");
  }

  const { data: user } = await res.json();

  return (
    <div
      className={`${roboto.variable} min-h-screen bg-admin-bg font-[family-name:var(--font-roboto)] text-admin-ink`}
    >
      <ToastProvider>
        <AuthProvider user={user as AuthUser}>
          <Sidebar />
          <div className="ml-[240px] min-h-screen">
            <Topbar />
            <main className="mx-auto max-w-[1800px] px-[30px] py-[26px]">
              {children}
            </main>
          </div>
        </AuthProvider>
      </ToastProvider>
    </div>
  );
};

export default AdminLayout;
