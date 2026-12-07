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
import { categoriesApi } from "@/api/categories";
import type { CategoryTrash } from "@/api/categories";
import { formatDateVN, formatTimeVN } from "@/lib/date";

import CategoryTrashTable from "./CategoryTrashTable";
import type { TrashedCategoryRow } from "./CategoryTrashTable";
import { useToast } from "../ui/ToastProvider";

type Dialog = {
  type: "restoreCategory" | "deleteCategory" | "purgeCategory";
  targets: TrashedCategoryRow[];
};

const TRASH_DAYS = 30;

const toRow = (c: CategoryTrash): TrashedCategoryRow => {
  const deleted = c.deleted_at ? new Date(c.deleted_at) : null;
  const daysLeft = deleted
    ? TRASH_DAYS - Math.floor((Date.now() - deleted.getTime()) / 86400000)
    : 0;

  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    parent: c.parent_name ?? undefined,
    level: c.parent_id === null ? "parent" : "child",
    postCount: c.post_count,
    deletedBy: c.deleted_by || "Không rõ",
    deletedAt: formatDateVN(c.deleted_at),
    deletedTime: formatTimeVN(c.deleted_at),
    daysLeft,
  };
};

const CategoriesTrashPage = () => {
  const toast = useToast();

  const [rows, setRows] = useState<TrashedCategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [deletedBy, setDeletedBy] = useState("");
  const [daysLeft, setDaysLeft] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const load = async () => {
    try {
      const data = await categoriesApi.trash();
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
        if (level && r.level !== level) return false;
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
    [rows, search, level, deletedBy, daysLeft, from, to],
  );

  const total = rows.length;
  const pendingCount = rows.filter((r) => r.daysLeft > 7).length;
  const soonCount = rows.filter(
    (r) => r.daysLeft > 0 && r.daysLeft <= 7,
  ).length;
  const expiredCount = rows.filter((r) => r.daysLeft <= 0).length;

  const deletedByOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.deletedBy))),
    [rows],
  );

  const applyDialog = async () => {
    if (!dialog) return;

    try {
      for (const t of dialog.targets) {
        if (dialog.type === "restoreCategory") {
          await categoriesApi.restore(t.id);
        } else {
          await categoriesApi.purge(t.id);
        }
      }
      await load();

      if (dialog.type === "restoreCategory") {
        toast.success(`Đã khôi phục ${dialog.targets.length} chuyên mục.`);
      } else {
        toast.success(`Đã xoá vĩnh viễn ${dialog.targets.length} chuyên mục.`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lỗi server");
    }

    setDialog(null);
    setSelected(new Set());
  };

  const resetFilters = () => {
    setSearch("");
    setLevel("");
    setDeletedBy("");
    setDaysLeft("");
    setFrom("");
    setTo("");
    setPage(1);
  };

  const selectedRows = rows.filter((r) => selected.has(r.id));

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Chuyên mục", "Thùng rác"]} />

      <PageHeader
        icon={<FaTrash />}
        title="Thùng rác chuyên mục"
        desc="Quản lý các chuyên mục đã xóa, xem thông tin và khôi phục khi cần thiết."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/categories" variant="default">
              <FaArrowLeft /> Quay lại chuyên mục
            </Button>
            <Button
              variant="danger"
              onClick={() =>
                setDialog({ type: "purgeCategory", targets: rows })
              }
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
          label="Tổng chuyên mục đã xóa"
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
          title="Tìm kiếm và lọc chuyên mục"
          desc="Tìm nhanh chuyên mục đã xóa theo tên, cấp chuyên mục hoặc thời gian."
          placeholder="Tìm kiếm theo tên chuyên mục..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={resetFilters}
          resetLabel="Đặt lại"
          fields={[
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
        unit="chuyên mục"
        clearIcon={<FaTimes />}
        onClear={() => setSelected(new Set())}
        actions={[
          {
            label: "Khôi phục",
            icon: <FaUndo />,
            onClick: () =>
              setDialog({ type: "restoreCategory", targets: selectedRows }),
          },
          {
            label: "Xóa vĩnh viễn",
            icon: <FaTrash />,
            danger: true,
            onClick: () =>
              setDialog({ type: "deleteCategory", targets: selectedRows }),
          },
        ]}
      />

      
      {loading ? (
        <p className="mt-4 text-sm text-admin-muted">Đang tải dữ liệu...</p>
      ) : (
        <CategoryTrashTable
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
          onRestore={(row) =>
            setDialog({ type: "restoreCategory", targets: [row] })
          }
          onDelete={(row) =>
            setDialog({ type: "deleteCategory", targets: [row] })
          }
        />
      )}

      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type ?? "deleteCategory"}
        count={dialog?.targets.length ?? 0}
        unit="chuyên mục"
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default CategoriesTrashPage;
