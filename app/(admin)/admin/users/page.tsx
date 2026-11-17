import type { Metadata } from "next";
import UserPage from "@/components/admin/users/UserPage";

export const metadata: Metadata = {
  title: "Quản lý người dùng - CMS Admin",
};

const AdminUsers = () => <UserPage />;

export default AdminUsers;
