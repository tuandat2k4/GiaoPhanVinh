"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
import BulkActionBar from "@/components/admin/ui/BulkActionBar";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import StatusBadge from "@/components/admin/ui/StatusBadge";
import TablePagination from "@/components/admin/ui/TablePagination";
import type { Tone } from "@/components/admin/ui/tone";
import { postsApi } from "@/api/posts";
import { categoriesApi } from "@/api/categories";
import type { Category } from "@/api/categories";
import type { PostRow } from "@/data/admin/posts.data";
import { formatDateVN, formatTimeVN } from "@/lib/date";
import { useToast } from "../ui/ToastProvider";

const headers = [
  "Ảnh đại diện",
  "Tiêu đề",
  "Chuyên mục",
  "Tác giả",
  "Ngày đăng",
  "Lượt xem",
  "Trạng thái",
  "Thao tác",
];

type Dialog = {
  type: "publish" | "unpublish" | "trash";
  targets: PostRow[];
};

const toRow = (p: {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  alt_text: string;
  category_id: number | null;
  category_name: string | null;
  author: string;
  tags: string;
  meta_title: string;
  meta_description: string;
  keywords: string;
  status: "draft" | "pending" | "published";
  views: number;
  featured: boolean;
  show_home: boolean;
  allow_comment: boolean;
  published_at: string | null;
  created_at: string;
}): PostRow => ({
  id: p.id,
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt,
  content: p.content,
  image: p.image,
  altText: p.alt_text,
  categoryId: p.category_id,
  category: p.category_name ?? "Chưa phân loại",
  author: p.author,
  tags: p.tags,
  metaTitle: p.meta_title,
  metaDescription: p.meta_description,
  keywords: p.keywords,
  date: formatDateVN(p.published_at ?? p.created_at),
  time: formatTimeVN(p.published_at ?? p.created_at),
  status: p.status,
  views: p.views,
  featured: p.featured,
  showHome: p.show_home,
  allowComment: p.allow_comment,
  publishedAt: p.published_at,
});

const PostTable = () => {
  const toast = useToast();
  const [rows, setRows] = useState<PostRow[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const load = async () => {
    try {
      const data = await postsApi.list();
      setRows(data.map(toRow));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    categoriesApi
      .list()
      .then(setCategories)
      .catch((error) => console.error(error));
  }, []);

  const filtered = useMemo(
    () =>
      rows.filter((p) => {
        if (search && !p.title.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (category && String(p.categoryId) !== category) return false;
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

  const selectedRows = rows.filter((r) => selected.has(r.id));

  const applyDialog = async () => {
    if (!dialog) return;

    try {
      for (const t of dialog.targets) {
        if (dialog.type === "trash") {
          await postsApi.remove(t.id);
        } else {
          await postsApi.update(t.id, {
            status: dialog.type === "publish" ? "published" : "draft",
          });
        }
      }
      await load();

      if (dialog.type === "trash") {
        toast.success(
          `Đã chuyển ${dialog.targets.length} bài viết vào thùng rác.`,
        );
      } else if (dialog.type === "publish") {
        toast.success(`Đã xuất bản ${dialog.targets.length} bài viết.`);
      } else {
        toast.success(
          `Đã chuyển ${dialog.targets.length} bài viết về bản nháp.`,
        );
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lỗi server");
    }

    setDialog(null);
    setSelected(new Set());
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Bài viết", "Danh sách bài viết"]} />

      <PageHeader
        icon={<FaFileAlt />}
        title="Bài viết"
        desc="Quản lý tất cả bài viết trên website Giáo phận Vinh."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/posts/trash" variant="default">
              <FaTrash /> Thùng rác
            </Button>
            <Button href="/admin/posts/create">
              <FaPlus /> Tạo bài viết
            </Button>
          </div>
        }
      />

      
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
                ...categories.map((c) => ({
                  value: String(c.id),
                  label: c.name,
                })),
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

      
      <BulkActionBar
        count={selected.size}
        unit="bài viết"
        onClear={() => setSelected(new Set())}
        actions={[
          {
            label: "Xuất bản",
            icon: <FaCheck />,
            onClick: () =>
              setDialog({ type: "publish", targets: selectedRows }),
          },
          {
            label: "Chuyển về nháp",
            icon: <FaPen />,
            onClick: () =>
              setDialog({ type: "unpublish", targets: selectedRows }),
          },
          {
            label: "Xóa",
            icon: <FaTrash />,
            danger: true,
            onClick: () => setDialog({ type: "trash", targets: selectedRows }),
          },
        ]}
      />

      
      {loading ? (
        <p className="mt-4 text-sm text-admin-muted">Đang tải dữ liệu...</p>
      ) : filtered.length === 0 ? (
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
                  {headers.map((h) => (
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
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-12 w-20 rounded-md object-cover"
                        />
                      ) : (
                        <div className="grid h-12 w-20 place-items-center rounded-md bg-admin-teal-soft text-admin-teal">
                          <FaFileAlt />
                        </div>
                      )}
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
                      <Badge color="gray">{p.category}</Badge>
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
                      {(p.views / 1000).toFixed(1)}K
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <StatusBadge status={p.status} />
                    </td>

                    <td className="border-b border-gray-100 px-3 py-3">
                      <div className="flex gap-1">
                        <Link
                          href={`/tin-tuc/${p.slug}`}
                          target="_blank"
                          title="Xem"
                          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                        >
                          <FaEye />
                        </Link>
                        <Link
                          href={`/admin/posts/${p.id}/edit`}
                          title="Sửa"
                          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                        >
                          <FaPen />
                        </Link>
                        <button
                          type="button"
                          title="Xóa"
                          onClick={() =>
                            setDialog({ type: "trash", targets: [p] })
                          }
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

      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type === "trash" ? "trash" : "delete"}
        count={dialog?.targets.length ?? 0}
        unit="bài viết"
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default PostTable;
