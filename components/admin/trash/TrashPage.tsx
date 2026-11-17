"use client";

import { useMemo, useState } from "react";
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
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import { trashStats, trashedPosts } from "@/data/admin/trash.data";
import type { TrashedPost } from "@/data/admin/trash.data";

import TrashTable from "./TrashTable";
import { toISODate } from "@/lib/date";

type Dialog = {
  type: "restore" | "delete" | "purge";
  targets: TrashedPost[];
};

const TrashPage = () => {
  const [rows, setRows] = useState<TrashedPost[]>(trashedPosts ?? []);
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

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (from && toISODate(r.deletedAt) < from) return false;
        if (to && toISODate(r.deletedAt) > to) return false;
        if (search && !r.title.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (category && r.category !== category) return false;
        if (deletedBy && r.deletedBy !== deletedBy) return false;
        if (daysLeft === "expired" && r.daysLeft > 0) return false;
        if (daysLeft === "soon" && (r.daysLeft <= 0 || r.daysLeft > 7))
          return false;
        return true;
      }),
    [rows, search, category, deletedBy, daysLeft, from, to],
  );

  const applyDialog = () => {
    if (!dialog) return;
    const ids = new Set(dialog.targets.map((t) => t.id));
    setRows((prev) => prev.filter((r) => !ids.has(r.id)));
    setSelected(new Set());
    setDialog(null);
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

  const selectedPosts = rows.filter((r) => selected.has(r.id));

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Bài viết", "Thùng rác"]} />

      <PageHeader
        icon={<FaTrash />}
        title="Thùng rác"
        desc="Quản lý các bài viết đã xóa, xem thông tin bài viết và khôi phục khi cần thiết."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/posts" variant="default">
              <FaArrowLeft /> Quay lại bài viết
            </Button>
            <Button
              variant="danger"
              onClick={() => setDialog({ type: "purge", targets: rows })}
            >
              <FaTrash /> Dọn sạch thùng rác
            </Button>
          </div>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaTrash />}
          value={trashStats[0].value}
          label={trashStats[0].label}
          color={trashStats[0].color}
        />
        <StatCard
          icon={<FaClock />}
          value={trashStats[1].value}
          label={trashStats[1].label}
          color={trashStats[1].color}
        />
        <StatCard
          icon={<FaExclamationTriangle />}
          value={trashStats[2].value}
          label={trashStats[2].label}
          color={trashStats[2].color}
        />
        <StatCard
          icon={<FaCalendarTimes />}
          value={trashStats[3].value}
          label={trashStats[3].label}
          color={trashStats[3].color}
        />
      </div>

      {/* bộ lọc - dùng chung FilterBar */}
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
                { value: "Thời sự", label: "Thời sự" },
                { value: "Mục vụ", label: "Mục vụ" },
                { value: "Phụng vụ", label: "Phụng vụ" },
                { value: "Suy niệm", label: "Suy niệm" },
                { value: "Giáo hạt", label: "Giáo hạt" },
              ],
            },
            {
              label: "Người xóa",
              value: deletedBy,
              onChange: setDeletedBy,
              options: [
                { value: "", label: "Tất cả người xóa" },
                { value: "Phan Văn Đạt", label: "Phan Văn Đạt" },
                { value: "Nguyễn Thị Hồng", label: "Nguyễn Thị Hồng" },
                { value: "Trần Minh Quân", label: "Trần Minh Quân" },
                { value: "Lê Hoàng Nam", label: "Lê Hoàng Nam" },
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

      {/* thanh thao tác hàng loạt */}
      {selected.size > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-3">
          <span className="text-sm font-semibold text-admin-teal-dark">
            Đã chọn {selected.size} bài viết
          </span>
          <button
            type="button"
            onClick={() =>
              setDialog({ type: "restore", targets: selectedPosts })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-admin-teal-dark"
          >
            <FaUndo /> Khôi phục
          </button>
          <button
            type="button"
            onClick={() =>
              setDialog({ type: "delete", targets: selectedPosts })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600"
          >
            <FaTrash /> Xóa vĩnh viễn
          </button>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-admin-muted"
          >
            <FaTimes /> Bỏ chọn
          </button>
        </div>
      )}

      {/* bảng */}
      <TrashTable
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
        onRestore={(post) => setDialog({ type: "restore", targets: [post] })}
        onDelete={(post) => setDialog({ type: "delete", targets: [post] })}
      />

      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type ?? "delete"}
        count={dialog?.targets.length ?? 0}
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default TrashPage;
