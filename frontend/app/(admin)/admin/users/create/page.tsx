import type { Metadata } from "next";
import UserCreatePage from "@/components/admin/users/UserCreatePage";

export const metadata: Metadata = {
  title: "Thêm người dùng - CMS Admin",
};

const AdminUsersCreate = () => <UserCreatePage />;

export default AdminUsersCreate;
