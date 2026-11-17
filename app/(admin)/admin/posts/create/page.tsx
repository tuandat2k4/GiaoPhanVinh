// app/(admin)/admin/posts/create/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import PostForm from "@/components/admin/posts/PostForm";

export const metadata: Metadata = {
  title: "Thêm bài viết - CMS Admin",
};

const AdminPostCreate = () => (
  <Suspense
    fallback={
      <div className="py-20 text-center text-sm text-admin-muted">
        Đang tải trình soạn thảo...
      </div>
    }
  >
    <PostForm />
  </Suspense>
);

export default AdminPostCreate;
