import type { Metadata } from "next";
import TrashPage from "@/components/admin/trash/TrashPage";

export const metadata: Metadata = {
  title: "Thùng rác - CMS Admin",
};

const AdminPostTrash = () => <TrashPage />;

export default AdminPostTrash;
