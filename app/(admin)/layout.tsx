import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Sidebar from "@/components/admin/layout/Sidebar";
import Topbar from "@/components/admin/layout/Topbar";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "CMS Admin",
};

const AdminLayout = ({ children }: LayoutProps<"/">) => (
  <div
    className={`${roboto.variable} min-h-screen bg-admin-bg font-[family-name:var(--font-roboto)] text-admin-ink`}
  >
    <Sidebar />
    <div className="ml-[240px] min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-[1800px] px-[30px] py-[26px]">
        {children}
      </main>
    </div>
  </div>
);

export default AdminLayout;
