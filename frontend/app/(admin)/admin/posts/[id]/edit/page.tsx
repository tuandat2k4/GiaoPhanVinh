import { Suspense } from "react";
import type { Metadata } from "next";
import PostForm from "@/components/admin/posts/PostForm";

export const metadata: Metadata = {
  title: "Sửa bài viết - CMS Admin",
};

const AdminPostEdit = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const postId = Number(id);

  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-admin-muted">
          Đang tải trình soạn thảo...
        </div>
      }
    >
      <PostForm postId={postId} />
    </Suspense>
  );
};

export default AdminPostEdit;
