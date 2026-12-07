"use client";

import { useRef } from "react";
import { FaImage, FaTrash, FaUpload } from "react-icons/fa";

import Button from "./Button";

const ImageUploader = ({
  image,
  onChange,
}: {
  image: string;
  onChange: (value: string) => void;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => pick(e.target.files?.[0])}
      />

      {image ? (
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt="Ảnh xem trước"
            className="mb-3 w-full rounded-lg border border-admin-line object-cover"
          />
          <div className="flex gap-2">
            <Button variant="default" onClick={() => inputRef.current?.click()}>
              <FaUpload /> Thay ảnh
            </Button>
            <Button variant="default" onClick={() => onChange("")}>
              <FaTrash /> Xóa ảnh
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-lg border border-dashed border-gray-300 bg-admin-bg px-4 py-8 text-center">
          <FaImage className="mb-2 text-2xl text-admin-muted" />
          <span className="text-sm font-semibold text-admin-ink">
            Kéo thả hình ảnh vào đây
          </span>
          <span className="mt-1 text-xs text-admin-muted">
            Hỗ trợ JPG, PNG, WEBP
          </span>
          <Button
            variant="default"
            className="mt-3"
            onClick={() => inputRef.current?.click()}
          >
            <FaUpload /> Chọn hình ảnh
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
