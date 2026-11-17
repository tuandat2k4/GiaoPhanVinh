"use client";

import { useEffect, useState } from "react";
import { FaUpload } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import { categories } from "@/data/admin/categories.data";
import type { CategoryRow } from "@/data/admin/categories.data";

type Form = {
  name: string;
  slug: string;
  parent: string;
  description: string;
  order: number;
  status: "active" | "hidden";
};

const empty: Form = {
  name: "",
  slug: "",
  parent: "",
  description: "",
  order: 1,
  status: "active",
};

const CategoryFormModal = ({
  open,
  editing,
  onClose,
  onSave,
}: {
  open: boolean;
  editing: CategoryRow | null;
  onClose: () => void;
  onSave: (data: Form & { id?: number }) => void;
}) => {
  const [form, setForm] = useState<Form>(empty);
  const [image, setImage] = useState("");

  useEffect(() => {
    if (!open) return;
    setForm(
      editing
        ? {
            name: editing.name,
            slug: editing.slug,
            parent: editing.parent ?? "",
            description: "",
            order: editing.order,
            status: editing.status,
          }
        : empty,
    );
    setImage("");
  }, [open, editing]);

  if (!open) return null;

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const pickImage = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="border-b border-admin-line px-5 py-4">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            {editing ? "Chỉnh sửa chuyên mục" : "Thêm chuyên mục mới"}
          </h2>
          <p className="mt-1 mb-0 text-xs text-admin-muted">
            {editing
              ? "Cập nhật thông tin và cấu hình hiển thị của chuyên mục."
              : "Nhập thông tin bên dưới để tạo chuyên mục mới."}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Tên chuyên mục" required>
              <TextInput
                value={form.name}
                onChange={(v) => set("name", v)}
                placeholder="Nhập tên chuyên mục"
              />
            </FormField>

            <FormField label="Đường dẫn (Slug)" required>
              <TextInput
                value={form.slug}
                onChange={(v) => set("slug", v)}
                placeholder="ten-chuyen-muc"
              />
            </FormField>

            <FormField label="Chuyên mục cha">
              <select
                value={form.parent}
                onChange={(e) => set("parent", e.target.value)}
                className="h-10 w-full rounded-lg border border-admin-line bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal"
              >
                <option value="">-- Chọn chuyên mục cha --</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Thứ tự hiển thị">
              <TextInput
                type="number"
                value={String(form.order)}
                onChange={(v) => set("order", Number(v) || 0)}
                placeholder="Ví dụ: 1"
              />
            </FormField>
          </div>

          <div className="mt-4">
            <FormField label="Mô tả ngắn">
              <TextInput
                value={form.description}
                onChange={(v) => set("description", v)}
                rows={3}
                placeholder="Nhập mô tả cho chuyên mục..."
              />
            </FormField>
          </div>

          <div className="mt-4">
            <FormField label="Ảnh đại diện">
              {image ? (
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt="Ảnh xem trước"
                    className="mb-2 w-40 rounded-lg border border-admin-line object-cover"
                  />
                  <Button variant="default" onClick={() => setImage("")}>
                    Xóa ảnh
                  </Button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-gray-300 bg-admin-bg px-4 py-6 text-center">
                  <FaUpload className="mb-2 text-xl text-admin-muted" />
                  <span className="text-sm font-semibold text-admin-ink">
                    Chọn ảnh
                  </span>
                  <span className="mt-1 text-xs text-admin-muted">
                    JPG, PNG hoặc WebP
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => pickImage(e.target.files?.[0])}
                  />
                </label>
              )}
            </FormField>
          </div>

          <div className="mt-4">
            <Switch
              checked={form.status === "active"}
              onChange={(v) => set("status", v ? "active" : "hidden")}
              label="Hiển thị chuyên mục trên website"
              desc="Tắt để chuyên mục ở trạng thái Đang ẩn."
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
          <Button variant="default" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={() => onSave({ ...form, id: editing?.id })}>
            {editing ? "Lưu thay đổi" : "Lưu chuyên mục"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CategoryFormModal;
