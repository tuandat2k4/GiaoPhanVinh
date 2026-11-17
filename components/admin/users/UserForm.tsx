"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import Select from "@/components/admin/ui/Select";
import TextInput from "@/components/admin/ui/TextInput";
import { roleOptions, statusOptions } from "@/data/admin/users.data";
import type { Role, User, UserStatus } from "@/data/admin/users.data";

export type UserFormData = {
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: UserStatus;
  password: string;
  avatar: string;
};

const UserForm = ({
  initial,
  mode,
  onSubmit,
  onCancel,
}: {
  initial?: User | null;
  mode: "create" | "edit";
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
}) => {
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [role, setRole] = useState<Role>(initial?.role ?? "contributor");
  const [status, setStatus] = useState<UserStatus>(initial?.status ?? "active");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [avatar, setAvatar] = useState(initial?.avatar ?? "");
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isCreate = mode === "create";

  const save = () => {
    const next: Record<string, string> = {};

    if (!name.trim()) next.name = "Vui lòng nhập họ và tên.";
    if (!email.trim()) next.email = "Vui lòng nhập email.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = "Email không hợp lệ.";

    if (isCreate) {
      if (!password) next.password = "Vui lòng nhập mật khẩu.";
      else if (password.length < 6)
        next.password = "Mật khẩu phải có ít nhất 6 ký tự.";
      if (password !== confirm) next.confirm = "Mật khẩu không khớp.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role,
      status,
      password,
      avatar,
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* ============ THÔNG TIN CÁ NHÂN ============ */}
        <Card className="p-5">
          <h2 className="mb-4 text-base font-bold text-admin-ink">
            Thông tin cá nhân
          </h2>

          <div className="flex flex-col gap-4">
            <FormField label="Ảnh đại diện">
              <ImageUploader image={avatar} onChange={setAvatar} />
            </FormField>

            <FormField label="Họ và tên" required error={errors.name}>
              <TextInput
                value={name}
                onChange={setName}
                placeholder="Nhập họ và tên"
                invalid={!!errors.name}
              />
            </FormField>

            <FormField label="Email" required error={errors.email}>
              <TextInput
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="example@email.com"
                invalid={!!errors.email}
              />
            </FormField>

            <FormField label="Số điện thoại">
              <TextInput
                value={phone}
                onChange={setPhone}
                placeholder="Nhập số điện thoại"
              />
            </FormField>
          </div>
        </Card>

        {/* ============ THÔNG TIN TÀI KHOẢN ============ */}
        <Card className="p-5">
          <h2 className="mb-4 text-base font-bold text-admin-ink">
            Thông tin tài khoản
          </h2>

          <div className="flex flex-col gap-4">
            <FormField label="Vai trò" required>
              <Select
                value={role}
                onChange={(v) => setRole(v as Role)}
                options={roleOptions}
              />
            </FormField>

            {isCreate && (
              <>
                <FormField label="Mật khẩu" required error={errors.password}>
                  <div className="relative">
                    <TextInput
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={setPassword}
                      placeholder="Nhập mật khẩu"
                      invalid={!!errors.password}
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

                <FormField
                  label="Nhập lại mật khẩu"
                  required
                  error={errors.confirm}
                >
                  <div className="relative">
                    <TextInput
                      type={showPass ? "text" : "password"}
                      value={confirm}
                      onChange={setConfirm}
                      placeholder="Nhập lại mật khẩu"
                      invalid={!!errors.confirm}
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
              </>
            )}

            <FormField label="Trạng thái" required>
              <Select
                value={status}
                onChange={(v) => setStatus(v as UserStatus)}
                options={statusOptions}
              />
            </FormField>
          </div>
        </Card>
      </div>

      {/* ============ NÚT ============ */}
      <Card className="mt-4 flex flex-wrap justify-end gap-2 p-4">
        <Button variant="default" onClick={onCancel}>
          Hủy
        </Button>
        <Button onClick={save}>
          {isCreate ? "Tạo người dùng" : "Lưu thay đổi"}
        </Button>
      </Card>
    </>
  );
};

export default UserForm;
