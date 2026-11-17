import Image from "next/image";
import type { Post } from "@/data/admin/posts.data";

const FeaturedPosts = ({ posts }: { posts: Post[] }) => {
  return (
    <div className="grid gap-3 p-4">
      {posts.map((post) => (
        <div key={post.id} className="flex items-center gap-2">
          <Image
            src={post.image}
            alt={post.title}
            width={62}
            height={45}
            className="h-11 w-16 flex-none rounded-md object-cover"
          />

          <div className="min-w-0">
            <p className="m-0 truncate text-sm font-semibold text-admin-ink">
              {post.title}
            </p>
            <p className="m-0 text-xs text-gray-400">
              {(post.views / 1000).toFixed(1)}K lượt xem
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedPosts;
