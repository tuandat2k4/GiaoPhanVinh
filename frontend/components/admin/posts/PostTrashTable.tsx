"use client";

import Link from "next/link";
import { FaFileAlt, FaTrash, FaUndo } from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import TablePagination from "@/components/admin/ui/TablePagination";
import AvatarCell from "@/components/admin/ui/AvatarCell";

export type TrashedPostRow = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  deletedBy: string;
  deletedAt: string;
  deletedTime: string;
  daysLeft: number;
};

const headers = [
  "Bài viết",
  "Chuyên mục",
  "Tác giả",
  "Người xóa",
  "Ngày xóa",
  "Thời gian còn lại",
  "Thao tác",
];

const PostTrashTable = ({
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
  rows: TrashedPostRow[];
  total: number;
  page: number;
  onPage: (p: number) => void;
  pageSize: number;
  onPageSize: (n: number) => void;
  selected: Set<number>;
  onToggle: (id: number) => void;
  onToggleAll: (ids: number[]) => void;
  onRestore: (row: TrashedPostRow) => void;
  onDelete: (row: TrashedPostRow) => void;
}) => {
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);
  const allChecked = paged.length > 0 && paged.every((r) => selected.has(r.id));

  if (rows.length === 0) {
    return (
      <Card className="mt-4">
        <EmptyState
          icon={<FaTrash />}
          title="Thùng rác bài viết đang trống"
          description="Hiện tại chưa có bài viết nào được chuyển vào thùng rác."
          action={
            <Link
              href="/admin/posts"
              className="inline-flex h-10 items-center rounded-lg border border-admin-line bg-white px-4 text-sm font-semibold text-gray-700 no-underline hover:bg-admin-bg"
            >
              Quay lại danh sách bài viết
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
          Danh sách bài viết đã xóa
        </div>
        <div className="text-xs text-admin-muted">
          Danh sách các bài viết đã được chuyển vào thùng rác.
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
            {paged.map((p) => (
              <tr key={p.id} className="h-[76px] hover:bg-gray-50">
                <td className="border-b border-gray-100 px-3 py-3">
                  <input
                    type="checkbox"
                    className="accent-admin-teal"
                    checked={selected.has(p.id)}
                    onChange={() => onToggle(p.id)}
                  />
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-12 w-16 flex-none rounded-md object-cover"
                      />
                    ) : (
                      <div className="grid h-12 w-16 flex-none place-items-center rounded-md bg-admin-teal-soft text-admin-teal">
                        <FaFileAlt />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-bold text-gray-800">
                        {p.title}
                      </p>
                      <p className="m-0 truncate text-xs text-gray-400">
                        {p.excerpt}
                      </p>
                      <p className="m-0 text-[11px] text-gray-300">
                        ID: #{p.id}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge color="gray">{p.category}</Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <AvatarCell name={p.author} />
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <AvatarCell name={p.deletedBy} />
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {p.deletedAt}
                  <small className="block text-xs text-gray-400">
                    {p.deletedTime}
                  </small>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge
                    color={
                      p.daysLeft <= 0
                        ? "red"
                        : p.daysLeft <= 7
                          ? "orange"
                          : "green"
                    }
                  >
                    {p.daysLeft <= 0 ? "Đã quá hạn" : `Còn ${p.daysLeft} ngày`}
                  </Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      title="Khôi phục"
                      onClick={() => onRestore(p)}
                      className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-admin-teal hover:bg-admin-teal-soft"
                    >
                      <FaUndo />
                    </button>
                    <button
                      type="button"
                      title="Xóa vĩnh viễn"
                      onClick={() => onDelete(p)}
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
        unit="bài viết"
        page={page}
        pageSize={pageSize}
        onPage={onPage}
        onPageSize={onPageSize}
      />
    </Card>
  );
};

export default PostTrashTable;
