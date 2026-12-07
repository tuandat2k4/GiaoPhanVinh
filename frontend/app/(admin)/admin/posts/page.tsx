import type { Metadata } from "next";
import PostTable from "@/components/admin/posts/PostTable";

export const metadata: Metadata = {
  title: "Bài viết - CMS Admin",
};

const AdminPosts = () => {
  return <PostTable />;
};

export default AdminPosts;
