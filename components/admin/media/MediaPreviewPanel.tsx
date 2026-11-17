"use client";

import {
  FaCopy,
  FaDownload,
  FaFileAlt,
  FaFileImage,
  FaFilePdf,
  FaFileVideo,
  FaFileWord,
  FaPen,
  FaTimes,
  FaTrash,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import { fileUrl, formatBytes } from "@/data/admin/media.data";
import type { MediaFile, MediaFolder } from "@/data/admin/media.data";

const extIcon = (ext: string) => {
  const e = ext.toLowerCase();
  if (e === "pdf") return <FaFilePdf />;
  if (["doc", "docx"].includes(e)) return <FaFileWord />;
  if (["mp4", "mov", "webm"].includes(e)) return <FaFileVideo />;
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(e)) return <FaFileImage />;
  return <FaFileAlt />;
};

const MediaPreviewPanel = ({
  file,
  folder,
  onClose,
  onEdit,
  onCopy,
  onDownload,
  onDelete,
}: {
  file: MediaFile | null;
  folder?: MediaFolder;
  onClose: () => void;
  onEdit: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onDelete: () => void;
}) => {
  if (!file) return null;

  const rows: { label: string; value: string }[] = [
    { label: "Tên file", value: file.name },
    { label: "Định dạng", value: file.ext },
    { label: "Dung lượng", value: formatBytes(file.sizeBytes) },
    {
      label: "Kích thước",
      value: file.width ? `${file.width} × ${file.height} px` : "—",
    },
    { label: "Ngày tải lên", value: file.uploadedAt },
    { label: "Thư mục", value: folder?.name ?? "—" },
    { label: "Đường dẫn", value: fileUrl(file) },
  ];

  return (
    <Card className="xl:sticky xl:top-4">
      <div className="flex items-center justify-between border-b border-admin-line px-4 py-3">
        <div className="text-base font-bold text-admin-ink">Thông tin file</div>
        <button
          type="button"
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
        >
          <FaTimes />
        </button>
      </div>

      <div className="p-4">
        {/* preview */}
        <div className="mb-4 grid h-48 place-items-center overflow-hidden rounded-lg border border-admin-line bg-admin-bg">
          {file.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={file.thumbnail}
              alt={file.name}
              className="max-h-48 w-full object-contain"
            />
          ) : (
            <span className="text-4xl text-gray-300">{extIcon(file.ext)}</span>
          )}
        </div>

        <div className="mb-3">
          <p className="m-0 text-sm font-bold break-all text-admin-ink">
            {file.name}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge
              color={
                file.kind === "image"
                  ? "blue"
                  : file.kind === "video"
                    ? "purple"
                    : "orange"
              }
            >
              {file.ext}
            </Badge>
            <span className="text-xs text-admin-muted">
              {formatBytes(file.sizeBytes)}
            </span>
          </div>
        </div>

        {/* bảng thuộc tính */}
        <div className="mb-4 overflow-hidden rounded-lg border border-admin-line">
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={
                "flex gap-3 px-3 py-2 text-xs " +
                (i % 2 === 0 ? "bg-admin-bg" : "bg-white")
              }
            >
              <span className="w-28 flex-none font-bold text-gray-500">
                {r.label}
              </span>
              <span className="min-w-0 break-all text-gray-700">{r.value}</span>
            </div>
          ))}
        </div>

        {/* thao tác */}
        <div className="flex flex-wrap gap-2">
          <Button variant="default" onClick={onEdit}>
            <FaPen /> Chỉnh sửa
          </Button>
          <Button variant="default" onClick={onCopy}>
            <FaCopy /> Sao chép
          </Button>
          <Button variant="default" onClick={onDownload}>
            <FaDownload /> Tải xuống
          </Button>
          <Button variant="danger" onClick={onDelete}>
            <FaTrash /> Xóa
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MediaPreviewPanel;
