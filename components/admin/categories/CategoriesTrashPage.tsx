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
import BulkActionBar from "@/components/admin/ui/BulkActionBar";
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import { trashedCategories } from "@/data/admin/categories.data";
import type { TrashedCategory } from "@/data/admin/categories.data";
import { toISODate } from "@/lib/date";

import CategoryTrashTable from "./CategoryTrashTable";

type Dialog = {
  type: "restoreCategory" | "deleteCategory" | "purgeCategory";
  targets: TrashedCategory[];
};

const CategoriesTrashPage = () => {
  const [rows, setRows] = useState<TrashedCategory[]>(trashedCategories ?? []);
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

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (from && toISODate(r.deletedAt) < from) return false;
        if (to && toISODate(r.deletedAt) > to) return false;
        if (search && !r.name.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (level && r.level !== level) return false;
        if (deletedBy && r.deletedBy !== deletedBy) return false;
        if (daysLeft === "expired" && r.daysLeft > 0) return false;
        if (daysLeft === "soon" && (r.daysLeft <= 0 || r.daysLeft > 7))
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

  const applyDialog = () => {
    if (!dialog) return;
    const ids = new Set(dialog.targets.map((t) => t.id));
    setRows((prev) => prev.filter((r) => !ids.has(r.id)));
    setSelected(new Set());
    setDialog(null);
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

      {/* thống kê */}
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

      {/* bộ lọc - dùng chung FilterBar */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc chuyên mục"
          desc="Tìm nhanh chuyên mục đã xóa theo tên, cấp chuyên mục hoặc thời gian."
          placeholder="Tìm kiếm theo tên chuyên mục..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={resetFilters}
          resetLabel="Đặt lại bộ lọc"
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

      {/* bảng */}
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
