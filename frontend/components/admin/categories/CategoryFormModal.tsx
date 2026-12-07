"use client";

import { useEffect, useState } from "react";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import Select from "@/components/admin/ui/Select";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import type { CategoryRow } from "@/data/admin/categories.data";

type Form = {
  name: string;
  slug: string;
  parent: string;
  description: string;
  order: number;
  status: "active" | "hidden";
  image: string;
  showInMenu: boolean;
  featured: boolean;
};

const empty: Form = {
  name: "",
  slug: "",
  parent: "",
  description: "",
  order: 1,
  status: "active",
  image: "",
  showInMenu: true,
  featured: false,
};

const statusOptions = [
  { value: "active", label: "Đang hoạt động" },
  { value: "hidden", label: "Đang ẩn" },
];

const CategoryFormModal = ({
  open,
  editing,
  parents,
  onClose,
  onSave,
}: {
  open: boolean;
  editing: CategoryRow | null;
  parents: CategoryRow[];
  onClose: () => void;
  onSave: (data: Form & { id?: number }) => void;
}) => {
  const [form, setForm] = useState<Form>(empty);

  useEffect(() => {
    if (!open) return;
    setForm(
      editing
        ? {
            name: editing.name,
            slug: editing.slug,
            parent: editing.parentId ? String(editing.parentId) : "",
            description: editing.description,
            order: editing.order,
            status: editing.status,
            image: editing.image,
            showInMenu: editing.showInMenu,
            featured: editing.featured,
          }
        : empty,
    );
  }, [open, editing]);

  if (!open) return null;

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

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
              <Select
                value={form.parent}
                onChange={(v) => set("parent", v)}
                options={[
                  { value: "", label: "-- Không có --" },
                  ...parents.map((c) => ({
                    value: String(c.id),
                    label: c.name,
                  })),
                ]}
              />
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
                rows={4}
                placeholder="Nhập mô tả cho chuyên mục..."
              />
            </FormField>
          </div>

          <div className="mt-4">
            <FormField label="Ảnh đại diện">
              <ImageUploader
                image={form.image}
                onChange={(v) => set("image", v)}
              />
            </FormField>
          </div>

          <div className="mt-4 flex flex-col gap-3.5">
            <FormField label="Trạng thái">
              <Select
                value={form.status}
                onChange={(v) => set("status", v as Form["status"])}
                options={statusOptions}
              />
            </FormField>

            <Switch
              checked={form.showInMenu}
              onChange={(v) => set("showInMenu", v)}
              label="Hiển thị trên menu chính"
              desc="Chuyên mục sẽ xuất hiện trong thanh điều hướng."
            />

            <Switch
              checked={form.featured}
              onChange={(v) => set("featured", v)}
              label="Đánh dấu chuyên mục nổi bật"
              desc="Ưu tiên hiển thị ở các vị trí nổi bật."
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
