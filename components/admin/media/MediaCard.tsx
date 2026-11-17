"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaCopy,
  FaDownload,
  FaEllipsisH,
  FaEye,
  FaFileAlt,
  FaFileImage,
  FaFilePdf,
  FaFileVideo,
  FaFileWord,
  FaPlay,
  FaTrash,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import { formatBytes } from "@/data/admin/media.data";
import type { MediaFile } from "@/data/admin/media.data";

const kindTone = {
  image: "blue",
  video: "purple",
  document: "orange",
} as const;

const extIcon = (ext: string) => {
  const e = ext.toLowerCase();
  if (e === "pdf") return <FaFilePdf />;
  if (["doc", "docx"].includes(e)) return <FaFileWord />;
  if (["mp4", "mov", "webm"].includes(e)) return <FaFileVideo />;
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(e)) return <FaFileImage />;
  return <FaFileAlt />;
};

const MediaCard = ({
  file,
  checked,
  onToggle,
  onOpen,
  onCopy,
  onDownload,
  onDelete,
}: {
  file: MediaFile;
  checked: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onDelete: () => void;
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  return (
    <div
      onClick={onOpen}
      className={
        "group relative cursor-pointer overflow-hidden rounded-[10px] border bg-white shadow-[0_2px_8px_rgba(25,48,75,0.04)] transition-colors " +
        (checked ? "border-admin-teal" : "border-admin-line hover:bg-admin-bg")
      }
    >
      {/* thumbnail */}
      <div className="relative h-32 bg-admin-bg">
        {file.thumbnail ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={file.thumbnail}
              alt={file.name}
              className="h-32 w-full object-cover"
            />
            {file.kind === "video" && (
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-black/45 text-lg text-white">
                  <FaPlay />
                </span>
              </span>
            )}
          </>
        ) : (
          <span className="grid h-32 w-full place-items-center text-3xl text-gray-300">
            {extIcon(file.ext)}
          </span>
        )}

        <div className="absolute top-2 left-2">
          <input
            type="checkbox"
            checked={checked}
            onClick={(e) => e.stopPropagation()}
            onChange={onToggle}
            className="accent-admin-teal"
            aria-label={`Chọn ${file.name}`}
          />
        </div>

        <div
          ref={menuRef}
          className="absolute top-2 right-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            title="Thao tác"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg"
          >
            <FaEllipsisH />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-lg border border-admin-line bg-white py-1 shadow-lg">
              {[
                { icon: <FaEye />, label: "Xem chi tiết", run: onOpen },
                { icon: <FaCopy />, label: "Sao chép đường dẫn", run: onCopy },
                { icon: <FaDownload />, label: "Tải xuống", run: onDownload },
                {
                  icon: <FaTrash />,
                  label: "Xóa file",
                  run: onDelete,
                  danger: true,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.run();
                    setMenuOpen(false);
                  }}
                  className={
                    "flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold " +
                    (item.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "text-gray-700 hover:bg-admin-bg")
                  }
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* thông tin */}
      <div className="p-3">
        <p
          className="m-0 truncate text-sm font-bold text-gray-800"
          title={file.name}
        >
          {file.name}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-xs text-gray-400">
            {formatBytes(file.sizeBytes)}
          </span>
          <Badge color={kindTone[file.kind]}>{file.ext}</Badge>
        </div>
      </div>
    </div>
  );
};

export default MediaCard;
