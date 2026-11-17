"use client";

import { useRef, useState } from "react";
import { FaCheck, FaFileAlt, FaTimes, FaUpload } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import {
  allowedUploadExt,
  formatBytes,
  MAX_UPLOAD_BYTES,
} from "@/data/admin/media.data";

type Picked = {
  name: string;
  ext: string;
  size: number;
  valid: boolean;
  reason?: string;
};

type Status = "idle" | "ready" | "uploading" | "success";

const MediaUploadDialog = ({
  open,
  onClose,
  onUploaded,
}: {
  open: boolean;
  onClose: () => void;
  onUploaded: (files: Picked[]) => void;
}) => {
  const [picked, setPicked] = useState<Picked[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const reset = () => {
    setPicked([]);
    setStatus("idle");
    setProgress(0);
    setDragOver(false);
  };

  const close = () => {
    reset();
    onClose();
  };

  const validate = (file: File): Picked => {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!allowedUploadExt.includes(ext))
      return {
        name: file.name,
        ext: ext.toUpperCase() || "?",
        size: file.size,
        valid: false,
        reason: "Định dạng không được hỗ trợ.",
      };
    if (file.size > MAX_UPLOAD_BYTES)
      return {
        name: file.name,
        ext: ext.toUpperCase(),
        size: file.size,
        valid: false,
        reason: "Vượt quá giới hạn 20 MB.",
      };
    return {
      name: file.name,
      ext: ext.toUpperCase(),
      size: file.size,
      valid: true,
    };
  };

  const addFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const next = Array.from(list).map(validate);
    setPicked((prev) => [...prev, ...next]);
    setStatus("ready");
  };

  const removeAt = (i: number) => {
    setPicked((prev) => prev.filter((_, idx) => idx !== i));
  };

  const upload = () => {
    const valid = picked.filter((p) => p.valid);
    if (!valid.length) return;
    setStatus("uploading");
    setProgress(0);
    let value = 0;
    const timer = setInterval(() => {
      value += 20;
      setProgress(value);
      if (value >= 100) {
        clearInterval(timer);
        setStatus("success");
        onUploaded(valid);
      }
    }, 120);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            Tải file lên
          </h2>
          <button
            type="button"
            onClick={close}
            className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
          >
            <FaTimes />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          {/* vùng kéo thả */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }}
            className={
              "flex flex-col items-center rounded-lg border border-dashed px-4 py-8 text-center transition-colors " +
              (dragOver
                ? "border-admin-teal bg-admin-teal-soft"
                : "border-gray-300 bg-admin-bg")
            }
          >
            <FaUpload className="mb-2 text-3xl text-admin-muted" />
            <span className="text-sm font-semibold text-admin-ink">
              Kéo thả file vào đây hoặc chọn file từ máy tính
            </span>
            <span className="mt-1 text-xs text-admin-muted">
              Hỗ trợ hình ảnh, video và tài liệu — tối đa 20 MB mỗi file
            </span>
            <Button
              variant="default"
              className="mt-3"
              onClick={() => inputRef.current?.click()}
            >
              <FaUpload /> Chọn file
            </Button>
            <input
              ref={inputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
          </div>

          {/* trạng thái đang tải */}
          {status === "uploading" && (
            <div className="mt-4">
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-gray-600">
                <span>Đang tải lên...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-admin-teal transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-teal-100 bg-admin-teal-soft px-3 py-2.5 text-sm font-semibold text-admin-teal-dark">
              <FaCheck /> Tải lên thành công{" "}
              {picked.filter((p) => p.valid).length} file.
            </div>
          )}

          {/* danh sách file */}
          {picked.length > 0 && (
            <div className="mt-4 overflow-hidden rounded-lg border border-admin-line">
              {picked.map((p, i) => (
                <div
                  key={`${p.name}-${i}`}
                  className="flex items-center gap-3 border-b border-gray-100 px-3 py-2 last:border-b-0"
                >
                  <FaFileAlt className="text-gray-400" />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-xs font-bold text-gray-700">
                      {p.name}
                    </p>
                    <p
                      className={
                        "m-0 text-[11px] " +
                        (p.valid ? "text-gray-400" : "text-red-500")
                      }
                    >
                      {p.ext} · {formatBytes(p.size)}
                      {p.reason ? ` · ${p.reason}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAt(i)}
                    className="grid h-6 w-6 flex-none place-items-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
          <Button variant="default" onClick={close}>
            Hủy
          </Button>
          <Button
            onClick={upload}
            disabled={!picked.some((p) => p.valid) || status === "uploading"}
          >
            {status === "uploading" ? "Đang tải lên..." : "Tải lên"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MediaUploadDialog;
