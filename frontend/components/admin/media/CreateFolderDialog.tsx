"use client";

import { useEffect, useState } from "react";
import { FaFolderPlus, FaTimes } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import FormField from "@/components/admin/ui/FormField";
import TextInput from "@/components/admin/ui/TextInput";

const CreateFolderDialog = ({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { name: string; description: string }) => void;
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setName("");
    setDescription("");
    setError("");
  }, [open]);

  if (!open) return null;

  const submit = () => {
    if (!name.trim()) {
      setError("Vui lòng nhập tên thư mục.");
      return;
    }
    onCreate({ name: name.trim(), description: description.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            Tạo thư mục
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
          >
            <FaTimes />
          </button>
        </div>

        <div className="px-5 py-4">
          <FormField label="Tên thư mục" required error={error}>
            <TextInput
              value={name}
              onChange={setName}
              placeholder="Ví dụ: Hình ảnh Giáo phận"
              invalid={!!error}
            />
          </FormField>

          <div className="mt-4">
            <FormField label="Mô tả" hint="Không bắt buộc">
              <TextInput
                value={description}
                onChange={setDescription}
                rows={3}
                placeholder="Mô tả ngắn về thư mục..."
              />
            </FormField>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
          <Button variant="default" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={submit}>
            <FaFolderPlus /> Tạo thư mục
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateFolderDialog;
