import Link from "next/link";
import {
  FaThLarge,
  FaPlus,
  FaFileAlt,
  FaCheck,
  FaClock,
  FaFolderOpen,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import BarChart from "@/components/admin/dashboard/BarChart";
import FeaturedPosts from "@/components/admin/dashboard/FeaturedPosts";
import { chartData, featuredPosts } from "@/data/admin/posts.data";
import Reveal from "@/components/admin/ui/Reveal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tổng quan - CMS Admin",
};

const AdminHome = () => {
  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Tổng quan"]} />

      <PageHeader
        icon={<FaThLarge />}
        title="Tổng quan"
        desc="Chào mừng bạn đến với hệ thống quản trị nội dung Giáo phận Vinh."
        action={
          <Button href="/admin/posts/create">
            <FaPlus /> Thêm bài viết
          </Button>
        }
      />

      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Reveal delay={0}>
          <StatCard
            icon={<FaFileAlt />}
            value="248"
            label="Tổng bài viết"
            trend="↑ 12%"
            color="blue"
          />
        </Reveal>
        <Reveal delay={60}>
          <StatCard
            icon={<FaCheck />}
            value="232"
            label="Đã xuất bản"
            trend="↑ 8%"
            color="green"
          />
        </Reveal>
        <Reveal delay={120}>
          <StatCard
            icon={<FaClock />}
            value="16"
            label="Chờ duyệt"
            trend="↑ 2%"
            color="orange"
          />
        </Reveal>
        <Reveal delay={180}>
          <StatCard
            icon={<FaFolderOpen />}
            value="12"
            label="Chuyên mục"
            trend="↑ 1%"
            color="purple"
          />
        </Reveal>
      </div>

      
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="m-0 text-base font-bold text-admin-ink">
              Thống kê bài viết 30 ngày qua
            </h2>
            <Link
              href="/admin/posts"
              className="text-xs font-semibold text-admin-teal no-underline"
            >
              Xem bài viết →
            </Link>
          </div>
          <div className="p-4">
            <BarChart data={chartData} />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="m-0 text-base font-bold text-admin-ink">
              Bài viết nổi bật
            </h2>
            <Link
              href="/admin/posts"
              className="text-xs font-semibold text-admin-teal no-underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <FeaturedPosts posts={featuredPosts} />
        </Card>
      </div>
    </>
  );
};

export default AdminHome;
