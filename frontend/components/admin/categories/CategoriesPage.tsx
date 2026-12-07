"use client";

import { useEffect, useMemo, useState } from "react";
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
import { categoriesApi } from "@/api/categories";
import type { Category } from "@/api/categories";
import type { CategoryRow } from "@/data/admin/categories.data";

import CategoryFormModal from "./CategoryFormModal";
import CategoryTable from "./CategoryTable";

import { useToast } from "@/components/admin/ui/ToastProvider";

type Dialog = {
  type: "hide" | "show" | "trash";
  targets: CategoryRow[];
};

const toRow = (c: Category): CategoryRow => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  parent: c.parent_name ?? undefined,
  parentId: c.parent_id,
  postCount: c.post_count,
  status: c.status,
  order: c.sort_order,
  createdAt: new Date(c.created_at).toLocaleDateString("vi-VN"),
  image: c.image,
  description: c.description,
  showInMenu: c.show_in_menu,
  featured: c.featured,
});

const CategoriesPage = () => {
  const toast = useToast();
  const [rows, setRows] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [level, setLevel] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryRow | null>(null);

  const load = async () => {
    try {
      const data = await categoriesApi.list();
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
  const totalPosts = rows.reduce((sum, r) => sum + (r.postCount ?? 0), 0);

  const applyDialog = async () => {
    if (!dialog) return;

    try {
      for (const t of dialog.targets) {
        if (dialog.type === "trash") {
          await categoriesApi.remove(t.id);
        } else {
          await categoriesApi.update(t.id, {
            status: dialog.type === "hide" ? "hidden" : "active",
          });
        }
      }
      await load();

      if (dialog.type === "trash") {
        toast.success(
          `Đã chuyển ${dialog.targets.length} chuyên mục vào thùng rác.`,
        );
      } else if (dialog.type === "hide") {
        toast.success(`Đã ẩn ${dialog.targets.length} chuyên mục.`);
      } else {
        toast.success(`Đã hiển thị ${dialog.targets.length} chuyên mục.`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lỗi server");
    }

    setDialog(null);
    setSelected(new Set());
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setLevel("");
    setPage(1);
  };

  const saveCategory = async (data: {
    id?: number;
    name: string;
    slug: string;
    parent: string;
    description: string;
    order: number;
    status: "active" | "hidden";
    image: string;
    showInMenu: boolean;
    featured: boolean;
  }) => {
    try {
      const parentId = data.parent ? Number(data.parent) : null;

      const payload = {
        name: data.name,
        slug: data.slug,
        parent_id: parentId,
        status: data.status,
        sort_order: data.order,
        image: data.image,
        description: data.description,
        show_in_menu: data.showInMenu,
        featured: data.featured,
      };

      if (data.id) {
        await categoriesApi.update(data.id, payload);
        toast.success("Đã cập nhật chuyên mục thành công.");
      } else {
        await categoriesApi.create(payload);
        toast.success("Đã tạo chuyên mục thành công.");
      }

      await load();
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi server");
    }
  };

  const selectedRows = rows.filter((r) => selected.has(r.id));

  const parentOptions = rows.filter((r) => !r.parentId && r.id !== editing?.id);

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

      
      {loading ? (
        <p className="mt-4 text-sm text-admin-muted">Đang tải dữ liệu...</p>
      ) : (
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
      )}

      
      <CategoryFormModal
        open={modalOpen}
        editing={editing}
        parents={parentOptions}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={saveCategory}
      />

      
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
