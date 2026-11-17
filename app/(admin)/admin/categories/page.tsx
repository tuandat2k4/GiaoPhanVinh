import type { Metadata } from "next";
import CategoriesPage from "@/components/admin/categories/CategoriesPage";

export const metadata: Metadata = {
  title: "Chuyên mục - CMS Admin",
};

const AdminCategories = () => <CategoriesPage />;

export default AdminCategories;
