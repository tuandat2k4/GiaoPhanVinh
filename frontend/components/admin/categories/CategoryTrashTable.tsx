"use client";

import Link from "next/link";
import { FaFolderOpen, FaTrash, FaUndo } from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import TablePagination from "@/components/admin/ui/TablePagination";
import AvatarCell from "../ui/AvatarCell";

export type TrashedCategoryRow = {
  id: number;
  name: string;
  slug: string;
  parent?: string;
  level: "parent" | "child";
  postCount: number;
  deletedBy: string;
  deletedAt: string;
  deletedTime: string;
  daysLeft: number;
};

const headers = [
  "Tên chuyên mục",
  "Cấp chuyên mục",
  "Chuyên mục cha",
  "Số bài viết",
  "Người xóa",
  "Ngày xóa",
  "Thời gian còn lại",
  "Thao tác",
];

const CategoryTrashTable = ({
  rows,
  total,
  page,
  onPage,
  pageSize,
  onPageSize,
  selected,
  onToggle,
  onToggleAll,
  onRestore,
  onDelete,
}: {
  rows: TrashedCategoryRow[];
  total: number;
  page: number;
  onPage: (p: number) => void;
  pageSize: number;
  onPageSize: (n: number) => void;
  selected: Set<number>;
  onToggle: (id: number) => void;
  onToggleAll: (ids: number[]) => void;
  onRestore: (row: TrashedCategoryRow) => void;
  onDelete: (row: TrashedCategoryRow) => void;
}) => {
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);
  const allChecked = paged.length > 0 && paged.every((r) => selected.has(r.id));

  if (rows.length === 0) {
    return (
      <Card className="mt-4">
        <EmptyState
          icon={<FaTrash />}
          title="Thùng rác chuyên mục đang trống"
          description="Hiện tại chưa có chuyên mục nào được chuyển vào thùng rác."
          action={
            <Link
              href="/admin/categories"
              className="inline-flex h-10 items-center rounded-lg border border-admin-line bg-white px-4 text-sm font-semibold text-gray-700 no-underline hover:bg-admin-bg"
            >
              Quay lại danh sách chuyên mục
            </Link>
          }
        />
      </Card>
    );
  }

  return (
    <Card className="mt-4">
      <div className="border-b border-admin-line px-4 py-3">
        <div className="text-base font-bold text-admin-ink">
          Danh sách chuyên mục đã xóa
        </div>
        <div className="text-xs text-admin-muted">
          Danh sách các chuyên mục đã được chuyển vào thùng rác.
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1180px] border-collapse text-left">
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
              <tr key={r.id} className="h-[76px] hover:bg-gray-50">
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
                    <div className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-admin-teal-soft text-admin-teal">
                      <FaFolderOpen />
                    </div>
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-bold text-gray-800">
                        {r.name}
                      </p>
                      <p className="m-0 text-xs text-gray-400">/{r.slug}</p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge color={r.level === "parent" ? "teal" : "blue"}>
                    {r.level === "parent" ? "Chuyên mục cha" : "Chuyên mục con"}
                  </Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.parent ?? "—"}
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.postCount} bài viết
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <AvatarCell name={r.deletedBy} />
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {r.deletedAt}
                  <small className="block text-xs text-gray-400">
                    {r.deletedTime}
                  </small>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge
                    color={
                      r.daysLeft <= 0
                        ? "red"
                        : r.daysLeft <= 7
                          ? "orange"
                          : "green"
                    }
                  >
                    {r.daysLeft <= 0 ? "Đã quá hạn" : `Còn ${r.daysLeft} ngày`}
                  </Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      title="Khôi phục"
                      onClick={() => onRestore(r)}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-admin-teal hover:bg-admin-teal-soft"
                    >
                      <FaUndo />
                    </button>
                    <button
                      type="button"
                      title="Xóa vĩnh viễn"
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

export default CategoryTrashTable;
