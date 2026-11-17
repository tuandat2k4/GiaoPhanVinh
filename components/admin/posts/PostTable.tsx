"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  FaCheck,
  FaClock,
  FaEye,
  FaFileAlt,
  FaPen,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import StatusBadge from "@/components/admin/ui/StatusBadge";
import TablePagination from "@/components/admin/ui/TablePagination";
import type { Tone } from "@/components/admin/ui/tone";
import { posts } from "@/data/admin/posts.data";
import type { Post } from "@/data/admin/posts.data";

const categoryTone: Record<string, Tone> = {
  "Thời sự": "blue",
  "Mục vụ": "green",
  "Phụng vụ": "orange",
  "Suy niệm": "purple",
  "Giáo hạt": "green",
};

const PostTable = () => {
  const [rows] = useState<Post[]>(posts);
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(
    () =>
      rows.filter((p) => {
        if (search && !p.title.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (category && p.category !== category) return false;
        if (status && p.status !== status) return false;
        return true;
      }),
    [rows, search, category, status],
  );

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const allChecked = paged.length > 0 && paged.every((p) => selected.has(p.id));

  const publishedCount = rows.filter((r) => r.status === "published").length;
  const pendingCount = rows.filter((r) => r.status === "pending").length;
  const draftCount = rows.filter((r) => r.status === "draft").length;

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setStatus("");
    setPage(1);
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Bài viết", "Danh sách bài viết"]} />

      <PageHeader
        icon={<FaFileAlt />}
        title="Bài viết"
        desc="Quản lý tất cả bài viết trên website Giáo phận Vinh."
        action={
          <Button href="/admin/posts/create">
            <FaPlus /> Tạo bài viết
          </Button>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaFileAlt />}
          value={String(rows.length)}
          label="Tổng bài viết"
          color="teal"
        />
        <StatCard
          icon={<FaCheck />}
          value={String(publishedCount)}
          label="Đã xuất bản"
          color="green"
        />
        <StatCard
          icon={<FaClock />}
          value={String(pendingCount)}
          label="Chờ duyệt"
          color="orange"
        />
        <StatCard
          icon={<FaPen />}
          value={String(draftCount)}
          label="Bản nháp"
          color="gray"
        />
      </div>

      {/* bộ lọc */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc bài viết"
          desc="Tìm nhanh bài viết theo tiêu đề, chuyên mục hoặc trạng thái."
          placeholder="Tìm kiếm theo tiêu đề bài viết..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={resetFilters}
          fields={[
            {
              label: "Chuyên mục",
              value: category,
              onChange: setCategory,
              options: [
                { value: "", label: "Tất cả chuyên mục" },
                { value: "Thời sự", label: "Thời sự" },
                { value: "Mục vụ", label: "Mục vụ" },
                { value: "Phụng vụ", label: "Phụng vụ" },
                { value: "Suy niệm", label: "Suy niệm" },
                { value: "Giáo hạt", label: "Giáo hạt" },
              ],
            },
            {
              label: "Trạng thái",
              value: status,
              onChange: setStatus,
              options: [
                { value: "", label: "Tất cả trạng thái" },
                { value: "published", label: "Đã xuất bản" },
                { value: "pending", label: "Chờ duyệt" },
                { value: "draft", label: "Bản nháp" },
              ],
            },
          ]}
        />
      </div>

      {/* bảng */}
      {filtered.length === 0 ? (
        <Card className="mt-4">
          <EmptyState
            icon={<FaFileAlt />}
            title="Không có bài viết nào."
            description="Thử đổi bộ lọc hoặc tìm kiếm với từ khóa khác."
            action={
              <Button variant="default" onClick={resetFilters}>
                Đặt lại bộ lọc
              </Button>
            }
          />
        </Card>
      ) : (
        <Card className="mt-4">
          <div className="border-b border-admin-line px-4 py-3">
            <div className="text-base font-bold text-admin-ink">
              Danh sách bài viết
            </div>
            <div className="text-xs text-admin-muted">
              Quản lý, chỉnh sửa và xuất bản các bài viết trên website.
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border-b border-admin-line px-3 py-3">
                    <input
                      type="checkbox"
                      className="accent-admin-teal"
                      checked={allChecked}
                      onChange={(e) =>
                        setSelected(
                          e.target.checked
                            ? new Set(paged.map((p) => p.id))
                            : new Set(),
                        )
                      }
                    />
                  </th>
                  {[
                    "Ảnh đại diện",
                    "Tiêu đề",
                    "Chuyên mục",
                    "Tác giả",
                    "Ngày đăng",
                    "Lượt xem",
                    "Trạng thái",
                    "Thao tác",
                  ].map((h) => (
                    <th
                      key={h}
                      className="border-b border-admin-line px-3 py-3 text-xs font-bold whitespace-nowrap text-gray-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paged.map((p) => (
                  <tr key={p.id} className="h-[68px] hover:bg-gray-50">
                    <td className="border-b border-gray-100 px-3 py-3">
                      <input
                        type="checkbox"
                        className="accent-admin-teal"
                        checked={selected.has(p.id)}
                        onChange={() =>
                          setSelected((prev) => {
                            const next = new Set(prev);
                            if (next.has(p.id)) next.delete(p.id);
                            else next.add(p.id);
                            return next;
                          })
                        }
                      />
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <Image
                        src={p.image}
                        alt={p.title}
                        width={74}
                        height={48}
                        className="h-12 w-20 rounded-md object-cover"
                      />
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <div className="max-w-sm">
                        <p className="m-0 text-sm font-bold text-gray-800">
                          {p.title}
                        </p>
                        <p className="m-0 truncate text-xs text-gray-400">
                          {p.excerpt}
                        </p>
                      </div>
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <Badge color={categoryTone[p.category] ?? "gray"}>
                        {p.category}
                      </Badge>
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                      {p.author}
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                      {p.date}
                      <small className="block text-xs text-gray-400">
                        {p.time}
                      </small>
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                      {(p.views / 1000).toFixed(1)}K{" "}
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <StatusBadge status={p.status} />
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          title="Xem"
                          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                        >
                          <FaEye />
                        </button>
                        <button
                          type="button"
                          title="Sửa"
                          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                        >
                          <FaPen />
                        </button>
                        <button
                          type="button"
                          title="Xóa"
                          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-red-500 hover:bg-red-50"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <TablePagination
            total={filtered.length}
            unit="bài viết"
            page={page}
            pageSize={pageSize}
            onPage={setPage}
            onPageSize={(n) => {
              setPageSize(n);
              setPage(1);
            }}
          />
        </Card>
      )}
    </>
  );
};

export default PostTable;
