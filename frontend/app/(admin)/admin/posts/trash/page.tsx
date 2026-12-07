import type { Metadata } from "next";
import PostsTrashPage from "@/components/admin/posts/PostTrashPage";

export const metadata: Metadata = {
  title: "Thùng rác bài viết - CMS Admin",
};

const AdminPostTrash = () => <PostsTrashPage />;

export default AdminPostTrash;
