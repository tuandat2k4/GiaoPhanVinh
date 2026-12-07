"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FaArrowLeft,
  FaCalendarTimes,
  FaClock,
  FaExclamationTriangle,
  FaTimes,
  FaTrash,
  FaUndo,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import BulkActionBar from "@/components/admin/ui/BulkActionBar";
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import { postsApi } from "@/api/posts";
import type { PostTrash } from "@/api/posts";
import { formatDateVN, formatTimeVN } from "@/lib/date";

import PostTrashTable from "./PostTrashTable";
import type { TrashedPostRow } from "./PostTrashTable";
import { useToast } from "../ui/ToastProvider";

type Dialog = {
  type: "restorePost" | "deletePost";
  targets: TrashedPostRow[];
};

const TRASH_DAYS = 30;

const toRow = (p: PostTrash): TrashedPostRow => {
  const deleted = p.deleted_at ? new Date(p.deleted_at) : null;
  const daysLeft = deleted
    ? TRASH_DAYS - Math.floor((Date.now() - deleted.getTime()) / 86400000)
    : 0;

  return {
    id: p.id,
    title: p.title,
    excerpt: p.excerpt,
    image: p.image,
    category: p.category_name ?? "Chưa phân loại",
    author: p.author,
    deletedBy: p.deleted_by || "Không rõ",
    deletedAt: formatDateVN(p.deleted_at),
    deletedTime: formatTimeVN(p.deleted_at),
    daysLeft,
  };
};

const PostsTrashPage = () => {
  const toast = useToast();
  const [rows, setRows] = useState<TrashedPostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [deletedBy, setDeletedBy] = useState("");
  const [daysLeft, setDaysLeft] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const load = async () => {
    try {
      const data = await postsApi.trash();
      setRows(data.map(toRow));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (search && !r.title.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (category && r.category !== category) return false;
        if (deletedBy && r.deletedBy !== deletedBy) return false;
        if (daysLeft === "expired" && r.daysLeft > 0) return false;
        if (daysLeft === "soon" && (r.daysLeft <= 0 || r.daysLeft > 7))
          return false;
        if (
          from &&
          r.deletedAt &&
          r.deletedAt.split("/").reverse().join("-") < from
        )
          return false;
        if (
          to &&
          r.deletedAt &&
          r.deletedAt.split("/").reverse().join("-") > to
        )
          return false;
        return true;
      }),
    [rows, search, category, deletedBy, daysLeft, from, to],
  );

  const total = rows.length;
  const pendingCount = rows.filter((r) => r.daysLeft > 7).length;
  const soonCount = rows.filter(
    (r) => r.daysLeft > 0 && r.daysLeft <= 7,
  ).length;
  const expiredCount = rows.filter((r) => r.daysLeft <= 0).length;

  const categoryOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.category))),
    [rows],
  );

  const deletedByOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.deletedBy))),
    [rows],
  );

  const applyDialog = async () => {
    if (!dialog) return;

    try {
      for (const t of dialog.targets) {
        if (dialog.type === "restorePost") {
          await postsApi.restore(t.id);
        } else {
          await postsApi.purge(t.id);
        }
      }
      await load();

      if (dialog.type === "restorePost") {
        toast.success(`Đã khôi phục ${dialog.targets.length} bài viết.`);
      } else {
        toast.success(`Đã xoá vĩnh viễn ${dialog.targets.length} bài viết.`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lỗi server");
    }

    setDialog(null);
    setSelected(new Set());
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setDeletedBy("");
    setDaysLeft("");
    setFrom("");
    setTo("");
    setPage(1);
  };

  const selectedRows = rows.filter((r) => selected.has(r.id));

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Bài viết", "Thùng rác"]} />

      <PageHeader
        icon={<FaTrash />}
        title="Thùng rác bài viết"
        desc="Quản lý các bài viết đã xóa, xem thông tin bài viết và khôi phục khi cần thiết."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/posts" variant="default">
              <FaArrowLeft /> Quay lại bài viết
            </Button>
            <Button
              variant="danger"
              onClick={() => setDialog({ type: "deletePost", targets: rows })}
            >
              <FaTrash /> Dọn sạch thùng rác
            </Button>
          </div>
        }
      />

      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaTrash />}
          value={String(total)}
          label="Tổng bài viết đã xóa"
          color="teal"
        />
        <StatCard
          icon={<FaClock />}
          value={String(pendingCount)}
          label="Chờ xử lý"
          color="blue"
        />
        <StatCard
          icon={<FaExclamationTriangle />}
          value={String(soonCount)}
          label="Sắp bị xóa"
          color="orange"
        />
        <StatCard
          icon={<FaCalendarTimes />}
          value={String(expiredCount)}
          label="Đã quá hạn"
          color="red"
        />
      </div>

      
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc bài viết"
          desc="Tìm nhanh bài viết đã xóa theo tiêu đề, chuyên mục hoặc thời gian."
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
                ...categoryOptions.map((c) => ({ value: c, label: c })),
              ],
            },
            {
              label: "Người xóa",
              value: deletedBy,
              onChange: setDeletedBy,
              options: [
                { value: "", label: "Tất cả người xóa" },
                ...deletedByOptions.map((d) => ({ value: d, label: d })),
              ],
            },
            { label: "Từ ngày", kind: "date", value: from, onChange: setFrom },
            { label: "Đến ngày", kind: "date", value: to, onChange: setTo },
            {
              label: "Thời gian còn lại",
              value: daysLeft,
              onChange: setDaysLeft,
              options: [
                { value: "", label: "Tất cả thời gian còn lại" },
                { value: "soon", label: "Còn ≤ 7 ngày" },
                { value: "expired", label: "Đã quá hạn" },
              ],
            },
          ]}
        />
      </div>

      
      <BulkActionBar
        count={selected.size}
        unit="bài viết"
        onClear={() => setSelected(new Set())}
        clearIcon={<FaTimes />}
        actions={[
          {
            label: "Khôi phục",
            icon: <FaUndo />,
            onClick: () =>
              setDialog({ type: "restorePost", targets: selectedRows }),
          },
          {
            label: "Xóa vĩnh viễn",
            icon: <FaTrash />,
            danger: true,
            onClick: () =>
              setDialog({ type: "deletePost", targets: selectedRows }),
          },
        ]}
      />

      
      {loading ? (
        <p className="mt-4 text-sm text-admin-muted">Đang tải dữ liệu...</p>
      ) : (
        <PostTrashTable
          rows={filtered}
          total={filtered.length}
          page={page}
          onPage={setPage}
          pageSize={pageSize}
          onPageSize={(n) => {
            setPageSize(n);
            setPage(1);
          }}
          selected={selected}
          onToggle={(id) =>
            setSelected((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            })
          }
          onToggleAll={(ids) => setSelected(new Set(ids))}
          onRestore={(post) =>
            setDialog({ type: "restorePost", targets: [post] })
          }
          onDelete={(post) =>
            setDialog({ type: "deletePost", targets: [post] })
          }
        />
      )}

      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type === "restorePost" ? "restore" : "delete"}
        count={dialog?.targets.length ?? 0}
        unit="bài viết"
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default PostsTrashPage;
