"use client";

import { useMemo, useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaFolderOpen,
  FaPlus,
  FaSortAmountDown,
  FaTrash,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import { categoryRows } from "@/data/admin/categories.data";
import type { CategoryRow } from "@/data/admin/categories.data";

import CategoryFormModal from "./CategoryFormModal";
import CategoryTable from "./CategoryTable";

type Dialog = {
  type: "hide" | "show" | "trash";
  targets: CategoryRow[];
};

const CategoriesPage = () => {
  const [rows, setRows] = useState<CategoryRow[]>(categoryRows ?? []);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [level, setLevel] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryRow | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (search && !r.name.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (status && r.status !== status) return false;
        if (level === "parent" && r.parent) return false;
        if (level === "child" && !r.parent) return false;
        return true;
      }),
    [rows, search, status, level],
  );

  const activeCount = rows.filter((r) => r.status === "active").length;
  const hiddenCount = rows.length - activeCount;
  const totalPosts = rows.reduce((sum, r) => sum + r.postCount, 0);

  const applyDialog = () => {
    if (!dialog) return;
    const ids = new Set(dialog.targets.map((t) => t.id));

    setRows((prev) => {
      if (dialog.type === "trash") return prev.filter((r) => !ids.has(r.id));
      const nextStatus = dialog.type === "hide" ? "hidden" : "active";
      return prev.map((r) =>
        ids.has(r.id) ? { ...r, status: nextStatus } : r,
      );
    });
    setDialog(null);
    setSelected(new Set());
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setLevel("");
    setPage(1);
  };

  const saveCategory = (data: {
    id?: number;
    name: string;
    slug: string;
    parent: string;
    order: number;
    status: "active" | "hidden";
  }) => {
    if (data.id) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === data.id
            ? {
                ...r,
                name: data.name,
                slug: data.slug,
                parent: data.parent || undefined,
                order: data.order,
                status: data.status,
              }
            : r,
        ),
      );
    } else {
      setRows((prev) => [
        {
          id: Math.max(...prev.map((r) => r.id)) + 1,
          name: data.name,
          slug: data.slug,
          parent: data.parent || undefined,
          postCount: 0,
          status: data.status,
          order: data.order,
          createdAt: "13/11/2026",
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
    setEditing(null);
  };

  const selectedRows = rows.filter((r) => selected.has(r.id));

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Chuyên mục"]} />

      <PageHeader
        icon={<FaFolderOpen />}
        title="Quản lý chuyên mục"
        desc="Quản lý danh sách chuyên mục, sắp xếp cấu trúc và phân loại nội dung bài viết trên website."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/categories/trash" variant="default">
              <FaTrash /> Thùng rác
            </Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              <FaPlus /> Thêm chuyên mục
            </Button>
          </div>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaFolderOpen />}
          value={String(rows.length)}
          label="Tổng chuyên mục"
          color="teal"
        />
        <StatCard
          icon={<FaEye />}
          value={String(activeCount)}
          label="Đang hoạt động"
          color="green"
        />
        <StatCard
          icon={<FaEyeSlash />}
          value={String(hiddenCount)}
          label="Đang ẩn"
          color="gray"
        />
        <StatCard
          icon={<FaSortAmountDown />}
          value={String(totalPosts)}
          label="Tổng bài viết"
          color="blue"
        />
      </div>

      {/* bộ lọc */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc chuyên mục"
          desc="Tìm nhanh chuyên mục theo tên, trạng thái hoặc cấu trúc phân cấp."
          placeholder="Tìm kiếm theo tên chuyên mục..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={resetFilters}
          fields={[
            {
              label: "Trạng thái",
              value: status,
              onChange: setStatus,
              options: [
                { value: "", label: "Tất cả trạng thái" },
                { value: "active", label: "Đang hoạt động" },
                { value: "hidden", label: "Đang ẩn" },
              ],
            },
            {
              label: "Cấp chuyên mục",
              value: level,
              onChange: setLevel,
              options: [
                { value: "", label: "Tất cả cấp" },
                { value: "parent", label: "Chuyên mục cha" },
                { value: "child", label: "Chuyên mục con" },
              ],
            },
          ]}
        />
      </div>

      {/* thanh thao tác hàng loạt */}
      {selected.size > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-3">
          <span className="text-sm font-semibold text-admin-teal-dark">
            Đã chọn {selected.size} chuyên mục
          </span>
          <button
            type="button"
            onClick={() => setDialog({ type: "show", targets: selectedRows })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-admin-teal-dark"
          >
            <FaEye /> Hiển thị
          </button>
          <button
            type="button"
            onClick={() => setDialog({ type: "hide", targets: selectedRows })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-admin-teal-dark"
          >
            <FaEyeSlash /> Ẩn
          </button>
          <button
            type="button"
            onClick={() => setDialog({ type: "trash", targets: selectedRows })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600"
          >
            <FaTrash /> Xóa
          </button>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-admin-muted"
          >
            Bỏ chọn
          </button>
        </div>
      )}

      {/* bảng */}
      <CategoryTable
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
        onEdit={(row) => {
          setEditing(row);
          setModalOpen(true);
        }}
        onToggleStatus={(row) =>
          setDialog({
            type: row.status === "active" ? "hide" : "show",
            targets: [row],
          })
        }
        onDelete={(row) => setDialog({ type: "trash", targets: [row] })}
      />

      {/* form thêm / sửa */}
      <CategoryFormModal
        open={modalOpen}
        editing={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={saveCategory}
      />

      {/* xác nhận */}
      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type ?? "trash"}
        count={dialog?.targets.length ?? 0}
        unit="chuyên mục"
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default CategoriesPage;
