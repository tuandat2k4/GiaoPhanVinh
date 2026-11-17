"use client";

import { useMemo, useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaKey,
  FaLock,
  FaPen,
  FaPlus,
  FaTimes,
  FaTrash,
  FaUnlock,
  FaUserAlt,
  FaUsers,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import BulkActionBar from "@/components/admin/ui/BulkActionBar";
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FilterBar from "@/components/admin/ui/FilterBar";
import FormField from "@/components/admin/ui/FormField";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import TextInput from "@/components/admin/ui/TextInput";
import {
  currentUserId,
  roleColor,
  roleLabel,
  statusColor,
  statusLabel,
  updateUser,
  userStats,
  users,
} from "@/data/admin/users.data";
import type { User, UserStatus } from "@/data/admin/users.data";
import { toISODate } from "@/lib/date";

import UserForm from "./UserForm";
import type { UserFormData } from "./UserForm";
import UserTable from "./UserTable";

type Dialog = {
  type: "lockUser" | "unlockUser" | "deleteUser";
  targets: User[];
};

// hôm nay và 7/30 ngày trước, dạng yyyy-mm-dd
const isoToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const isoDaysAgo = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const UserPage = () => {
  const [rows, setRows] = useState<User[]>([...users]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);

  // lọc
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [created, setCreated] = useState("");

  // phân trang
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // modal sửa
  const [editing, setEditing] = useState<User | null>(null);

  // modal xem chi tiết
  const [detail, setDetail] = useState<User | null>(null);

  // modal đặt lại mật khẩu
  const [resetTarget, setResetTarget] = useState<User | null>(null);
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");
  const [passError, setPassError] = useState("");
  const [showPass, setShowPass] = useState(false);

  /* ---------- lọc danh sách ---------- */

  const filtered = useMemo(
    () =>
      rows.filter((u) => {
        const q = search.trim().toLowerCase();
        if (
          q &&
          !u.name.toLowerCase().includes(q) &&
          !u.email.toLowerCase().includes(q) &&
          !u.phone.includes(q)
        )
          return false;
        if (role && u.role !== role) return false;
        if (status && u.status !== status) return false;

        const day = toISODate(u.createdAt);
        if (created === "today" && day !== isoToday()) return false;
        if (created === "7" && day < isoDaysAgo(7)) return false;
        if (created === "30" && day < isoDaysAgo(30)) return false;

        return true;
      }),
    [rows, search, role, status, created],
  );

  const resetFilters = () => {
    setSearch("");
    setRole("");
    setStatus("");
    setCreated("");
    setPage(1);
  };

  /* ---------- bảo vệ tài khoản ---------- */

  // tài khoản đang đăng nhập
  const isCurrent = (u: User) => u.id === currentUserId;

  // quản trị viên cuối cùng
  const isLastAdmin = (u: User) =>
    u.role === "admin" && rows.filter((x) => x.role === "admin").length <= 1;

  // không được khóa / xóa
  const canBlock = (u: User) => !isCurrent(u) && !isLastAdmin(u);

  /* ---------- thao tác ---------- */

  const openLock = (u: User) => {
    if (!canBlock(u)) return;
    setDialog({
      type: u.status === "active" ? "lockUser" : "unlockUser",
      targets: [u],
    });
  };

  const openDelete = (u: User) => {
    if (!canBlock(u)) return;
    setDialog({ type: "deleteUser", targets: [u] });
  };

  const applyDialog = () => {
    if (!dialog) return;
    const ids = new Set(dialog.targets.map((t) => t.id));

    if (dialog.type === "deleteUser") {
      setRows((prev) => prev.filter((u) => !ids.has(u.id)));
    } else {
      const nextStatus: UserStatus =
        dialog.type === "lockUser" ? "locked" : "active";
      setRows((prev) =>
        prev.map((u) => (ids.has(u.id) ? { ...u, status: nextStatus } : u)),
      );
    }

    setDialog(null);
    setSelected(new Set());
  };

  // khóa / mở khóa hàng loạt
  const bulkLock = () => {
    const targets = rows.filter(
      (u) => selected.has(u.id) && canBlock(u) && u.status === "active",
    );
    if (targets.length === 0) return;
    setDialog({ type: "lockUser", targets });
  };

  const bulkUnlock = () => {
    const targets = rows.filter(
      (u) => selected.has(u.id) && canBlock(u) && u.status === "locked",
    );
    if (targets.length === 0) return;
    setDialog({ type: "unlockUser", targets });
  };

  const bulkDelete = () => {
    const targets = rows.filter((u) => selected.has(u.id) && canBlock(u));
    if (targets.length === 0) return;
    setDialog({ type: "deleteUser", targets });
  };

  // sửa người dùng
  const saveEdit = (data: UserFormData) => {
    if (!editing) return;
    const updated: User = {
      ...editing,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      status: data.status,
      avatar: data.avatar,
    };
    setRows((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    updateUser(updated.id, updated);
    setEditing(null);
  };

  // đặt lại mật khẩu
  const doResetPassword = () => {
    if (!pass1) {
      setPassError("Vui lòng nhập mật khẩu mới.");
      return;
    }
    if (pass1.length < 6) {
      setPassError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }
    if (pass1 !== pass2) {
      setPassError("Hai mật khẩu không khớp.");
      return;
    }
    setPassError("");
    setPass1("");
    setPass2("");
    setResetTarget(null);
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Người dùng"]} />

      <PageHeader
        icon={<FaUsers />}
        title="Quản lý người dùng"
        desc="Quản lý tài khoản, vai trò và quyền truy cập hệ thống CMS."
        action={
          <Button href="/admin/users/create">
            <FaPlus /> Thêm người dùng
          </Button>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaUsers />}
          value={String(userStats.total)}
          label="Tổng người dùng"
          color="teal"
        />
        <StatCard
          icon={<FaUserAlt />}
          value={String(userStats.active)}
          label="Đang hoạt động"
          color="green"
        />
        <StatCard
          icon={<FaLock />}
          value={String(userStats.locked)}
          label="Đang bị khóa"
          color="red"
        />
        <StatCard
          icon={<FaKey />}
          value={String(userStats.admin)}
          label="Quản trị viên"
          color="purple"
        />
      </div>

      {/* bộ lọc */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc người dùng"
          desc="Tìm nhanh tài khoản theo tên, email, vai trò hoặc trạng thái."
          placeholder="Tìm theo tên, email hoặc số điện thoại..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={resetFilters}
          resetLabel="Đặt lại"
          fields={[
            {
              label: "Vai trò",
              value: role,
              onChange: setRole,
              options: [
                { value: "", label: "Tất cả vai trò" },
                { value: "admin", label: "Quản trị viên" },
                { value: "editor", label: "Biên tập viên" },
                { value: "author", label: "Tác giả" },
                { value: "contributor", label: "Cộng tác viên" },
              ],
            },
            {
              label: "Trạng thái",
              value: status,
              onChange: setStatus,
              options: [
                { value: "", label: "Tất cả trạng thái" },
                { value: "active", label: "Đang hoạt động" },
                { value: "locked", label: "Đang khóa" },
                { value: "pending", label: "Chờ xác nhận" },
              ],
            },
            {
              label: "Ngày tạo",
              value: created,
              onChange: setCreated,
              options: [
                { value: "", label: "Tất cả thời gian" },
                { value: "today", label: "Hôm nay" },
                { value: "7", label: "7 ngày qua" },
                { value: "30", label: "30 ngày qua" },
              ],
            },
          ]}
        />
      </div>

      {/* thao tác hàng loạt */}
      <BulkActionBar
        count={selected.size}
        unit="người dùng"
        onClear={() => setSelected(new Set())}
        clearIcon={<FaTimes />}
        actions={[
          { label: "Khóa tài khoản", icon: <FaLock />, onClick: bulkLock },
          {
            label: "Mở khóa tài khoản",
            icon: <FaUnlock />,
            onClick: bulkUnlock,
          },
          {
            label: "Xóa",
            icon: <FaTrash />,
            onClick: bulkDelete,
            danger: true,
          },
        ]}
      />

      {/* bảng */}
      <UserTable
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
        onView={setDetail}
        onEdit={(u) => setEditing(u)}
        onLock={openLock}
        onResetPassword={(u) => {
          setPass1("");
          setPass2("");
          setPassError("");
          setResetTarget(u);
        }}
        onDelete={openDelete}
      />

      {/* ===== MODAL SỬA ===== */}
      {editing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
              <h2 className="m-0 text-base font-bold text-admin-ink">
                Sửa người dùng
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-5">
              <UserForm
                key={editing.id}
                mode="edit"
                initial={editing}
                onSubmit={saveEdit}
                onCancel={() => setEditing(null)}
              />
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL XEM CHI TIẾT ===== */}
      {detail && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
              <h2 className="m-0 text-base font-bold text-admin-ink">
                Chi tiết người dùng
              </h2>
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col gap-3 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 flex-none place-items-center rounded-full bg-admin-teal-soft text-xl font-bold text-admin-teal-dark">
                  {detail.name.charAt(0)}
                </div>
                <div>
                  <p className="m-0 text-base font-bold text-admin-ink">
                    {detail.name}
                  </p>
                  <p className="m-0 text-xs text-gray-400">{detail.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge color={roleColor[detail.role]}>
                  {roleLabel[detail.role]}
                </Badge>
                <Badge color={statusColor[detail.status]}>
                  {statusLabel[detail.status]}
                </Badge>
              </div>

              <div className="mt-1 divide-y divide-gray-100 border-t border-gray-100">
                {[
                  ["Số điện thoại", detail.phone || "—"],
                  ["Ngày tạo tài khoản", detail.createdAt],
                  ["Đăng nhập gần nhất", detail.lastLogin],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <span className="text-admin-muted">{label}</span>
                    <span className="font-semibold text-admin-ink">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
              <Button variant="default" onClick={() => setDetail(null)}>
                Đóng
              </Button>
              <Button
                onClick={() => {
                  setEditing(detail);
                  setDetail(null);
                }}
              >
                <FaPen /> Chỉnh sửa
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL ĐẶT LẠI MẬT KHẨU ===== */}
      {resetTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
              <h2 className="m-0 text-base font-bold text-admin-ink">
                Đặt lại mật khẩu
              </h2>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
              >
                <FaTimes />
              </button>
            </div>

            <div className="px-5 py-4">
              <p className="mb-4 text-sm text-admin-muted">
                Đặt lại mật khẩu cho{" "}
                <b className="text-admin-ink">{resetTarget.name}</b>
              </p>

              <div className="flex flex-col gap-4">
                <FormField label="Mật khẩu mới" required error={passError}>
                  <div className="relative">
                    <TextInput
                      type={showPass ? "text" : "password"}
                      value={pass1}
                      onChange={(v) => {
                        setPass1(v);
                        setPassError("");
                      }}
                      placeholder="Nhập mật khẩu mới"
                      invalid={!!passError}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-admin-teal"
                    >
                      {showPass ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </FormField>

                <FormField label="Nhập lại mật khẩu mới" required>
                  <TextInput
                    type={showPass ? "text" : "password"}
                    value={pass2}
                    onChange={(v) => {
                      setPass2(v);
                      setPassError("");
                    }}
                    placeholder="Nhập lại mật khẩu mới"
                  />
                </FormField>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
              <Button variant="default" onClick={() => setResetTarget(null)}>
                Hủy
              </Button>
              <Button onClick={doResetPassword}>Xác nhận đặt lại</Button>
            </div>
          </div>
        </div>
      )}

      {/* ===== XÁC NHẬN ===== */}
      <ConfirmDialog
        open={dialog !== null}
        type={dialog?.type ?? "deleteUser"}
        count={dialog?.targets.length ?? 0}
        unit="người dùng"
        onClose={() => setDialog(null)}
        onConfirm={applyDialog}
      />
    </>
  );
};

export default UserPage;
