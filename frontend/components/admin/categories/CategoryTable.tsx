"use client";

import {
  FaEye,
  FaEyeSlash,
  FaFolderOpen,
  FaPen,
  FaTrash,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import StatusBadge from "@/components/admin/ui/StatusBadge";
import type { CategoryRow } from "@/data/admin/categories.data";
import TablePagination from "@/components/admin/ui/TablePagination";

const headers = [
  "Tên chuyên mục",
  "Chuyên mục cha",
  "Số bài viết",
  "Trạng thái",
  "Thứ tự",
  "Ngày tạo",
  "Thao tác",
];

const CategoryTable = ({
  rows,
  total,
  page,
  onPage,
  pageSize,
  onPageSize,
  selected,
  onToggle,
  onToggleAll,
  onEdit,
  onToggleStatus,
  onDelete,
}: {
  rows: CategoryRow[];
  total: number;
  page: number;
  onPage: (p: number) => void;
  pageSize: number;
  onPageSize: (n: number) => void;
  selected: Set<number>;
  onToggle: (id: number) => void;
  onToggleAll: (ids: number[]) => void;
  onEdit: (row: CategoryRow) => void;
  onToggleStatus: (row: CategoryRow) => void;
  onDelete: (row: CategoryRow) => void;
}) => {
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);
  const allChecked = paged.length > 0 && paged.every((r) => selected.has(r.id));

  if (rows.length === 0) {
    return (
      <Card className="mt-4">
        <EmptyState
          icon={<FaFolderOpen />}
          title="Chưa có chuyên mục nào."
          description="Bạn chưa tạo chuyên mục nào. Hãy tạo chuyên mục đầu tiên để bắt đầu phân loại nội dung."
        />
      </Card>
    );
  }

  return (
    <Card className="mt-4">
      <div className="border-b border-admin-line px-4 py-3">
        <div className="text-base font-bold text-admin-ink">
          Danh sách chuyên mục
        </div>
        <div className="text-xs text-admin-muted">
          Quản lý, chỉnh sửa và sắp xếp các chuyên mục nội dung trên website.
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
                    onToggleAll(e.target.checked ? paged.map((r) => r.id) : [])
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
            {paged.map((r) => (
              <tr key={r.id} className="h-[68px] hover:bg-gray-50">
                <td className="border-b border-gray-100 px-3 py-3">
                  <input
                    type="checkbox"
                    className="accent-admin-teal"
                    checked={selected.has(r.id)}
                    onChange={() => onToggle(r.id)}
                  />
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex items-center gap-3">
                    {r.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.image}
                        alt={r.name}
                        className="h-9 w-9 flex-none rounded-lg border border-admin-line object-cover"
                      />
                    ) : (
                      <div className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-admin-teal-soft text-admin-teal">
                        <FaFolderOpen />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-bold text-gray-800">
                        {r.name}
                      </p>
                      <p className="m-0 text-xs text-gray-400">/{r.slug}</p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {r.featured && <Badge color="orange">Nổi bật</Badge>}
                        {r.showInMenu && <Badge color="green">Trên menu</Badge>}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.parent ?? "—"}
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.postCount} bài viết
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <StatusBadge status={r.status} />
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.order}
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.createdAt}
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      title="Chỉnh sửa"
                      onClick={() => onEdit(r)}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                    >
                      <FaPen />
                    </button>
                    <button
                      type="button"
                      title={r.status === "active" ? "Ẩn" : "Hiện"}
                      onClick={() => onToggleStatus(r)}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
                    >
                      {r.status === "active" ? <FaEyeSlash /> : <FaEye />}
                    </button>
                    <button
                      type="button"
                      title="Xóa"
                      onClick={() => onDelete(r)}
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
        total={total}
        unit="chuyên mục"
        page={page}
        pageSize={pageSize}
        onPage={onPage}
        onPageSize={onPageSize}
      />
    </Card>
  );
};

export default CategoryTable;
