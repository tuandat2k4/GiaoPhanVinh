"use client";

import {
  FaEllipsisH,
  FaEye,
  FaKey,
  FaLock,
  FaPen,
  FaTrash,
  FaUnlock,
  FaUsers,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import TablePagination from "@/components/admin/ui/TablePagination";
import {
  roleColor,
  roleLabel,
  statusColor,
  statusLabel,
} from "@/data/admin/users.data";
import type { User } from "@/data/admin/users.data";

const headers = [
  "Người dùng",
  "Số điện thoại",
  "Vai trò",
  "Trạng thái",
  "Ngày tạo",
  "Đăng nhập gần nhất",
  "Thao tác",
];

const UserTable = ({
  rows,
  total,
  page,
  onPage,
  pageSize,
  onPageSize,
  selected,
  onToggle,
  onToggleAll,
  onView,
  onEdit,
  onLock,
  onResetPassword,
  onDelete,
}: {
  rows: User[];
  total: number;
  page: number;
  onPage: (p: number) => void;
  pageSize: number;
  onPageSize: (n: number) => void;
  selected: Set<number>;
  onToggle: (id: number) => void;
  onToggleAll: (ids: number[]) => void;
  onView: (row: User) => void;
  onEdit: (row: User) => void;
  onLock: (row: User) => void;
  onResetPassword: (row: User) => void;
  onDelete: (row: User) => void;
}) => {
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);
  const allChecked = paged.length > 0 && paged.every((r) => selected.has(r.id));

  if (rows.length === 0) {
    return (
      <Card className="mt-4">
        <EmptyState
          icon={<FaUsers />}
          title="Không có người dùng nào."
          description="Thử đổi bộ lọc hoặc tìm kiếm với từ khóa khác."
        />
      </Card>
    );
  }

  return (
    <Card className="mt-4">
      <div className="border-b border-admin-line px-4 py-3">
        <div className="text-base font-bold text-admin-ink">
          Danh sách người dùng
        </div>
        <div className="text-xs text-admin-muted">
          Quản lý tài khoản, vai trò và quyền truy cập hệ thống CMS.
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1080px] border-collapse text-left">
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
            {paged.map((u) => (
              <tr key={u.id} className="h-[68px] hover:bg-gray-50">
                {/* chọn */}
                <td className="border-b border-gray-100 px-3 py-3">
                  <input
                    type="checkbox"
                    className="accent-admin-teal"
                    checked={selected.has(u.id)}
                    onChange={() => onToggle(u.id)}
                  />
                </td>

                {/* người dùng */}
                <td className="border-b border-gray-100 px-3 py-3">
                  <div className="flex items-center gap-3">
                    {u.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="h-9 w-9 flex-none rounded-full object-cover"
                      />
                    ) : (
                      <div className="grid h-9 w-9 flex-none place-items-center rounded-full bg-admin-teal-soft text-sm font-bold text-admin-teal-dark">
                        {u.name.charAt(0)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-bold text-gray-800">
                        {u.name}
                      </p>
                      <p className="m-0 text-xs text-gray-400">{u.email}</p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {u.phone || "—"}
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge color={roleColor[u.role]}>{roleLabel[u.role]}</Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3">
                  <Badge color={statusColor[u.status]}>
                    {statusLabel[u.status]}
                  </Badge>
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {u.createdAt}
                </td>

                <td className="border-b border-gray-100 px-3 py-3 text-sm text-gray-700">
                  {u.lastLogin}
                </td>

                {/* thao tác */}
                <td className="border-b border-gray-100 px-3 py-3">
                  <details className="relative">
                    <summary className="grid h-7 w-7 cursor-pointer list-none place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg">
                      <FaEllipsisH />
                    </summary>

                    <div className="absolute right-0 z-20 mt-1 w-48 overflow-hidden rounded-lg border border-admin-line bg-white py-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => onView(u)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                      >
                        <FaEye /> Xem chi tiết
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(u)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                      >
                        <FaPen /> Chỉnh sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => onLock(u)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                      >
                        {u.status === "active" ? <FaLock /> : <FaUnlock />}
                        {u.status === "active"
                          ? "Khóa tài khoản"
                          : "Mở khóa tài khoản"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onResetPassword(u)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                      >
                        <FaKey /> Đặt lại mật khẩu
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(u)}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <FaTrash /> Xóa người dùng
                      </button>
                    </div>
                  </details>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TablePagination
        total={total}
        unit="người dùng"
        page={page}
        pageSize={pageSize}
        onPage={onPage}
        onPageSize={onPageSize}
      />
    </Card>
  );
};

export default UserTable;
