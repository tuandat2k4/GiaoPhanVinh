import type { Metadata } from "next";
import CategoriesCreatePage from "@/components/admin/categories/CategoriesCreatePage";

export const metadata: Metadata = {
  title: "Tạo chuyên mục - CMS Admin",
};

const AdminCategoriesCreate = () => <CategoriesCreatePage />;

export default AdminCategoriesCreate;
