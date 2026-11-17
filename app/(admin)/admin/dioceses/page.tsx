import type { Metadata } from "next";
import DiocesesPage from "@/components/admin/dioceses/DiocesesPage";

export const metadata: Metadata = {
  title: "Giáo hạt - CMS Admin",
};

const page = () => <DiocesesPage />;

export default page;
