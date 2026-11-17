"use client";

import { useMemo, useState } from "react";
import {
  FaFolderPlus,
  FaImages,
  FaFileAlt,
  FaFileVideo,
  FaFilePdf,
  FaUpload,
  FaTrash,
  FaDownload,
  FaTimes,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import BulkActionBar from "@/components/admin/ui/BulkActionBar";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import TablePagination from "@/components/admin/ui/TablePagination";
import {
  fileUrl,
  formatBytes,
  mediaFiles,
  mediaFolders,
  mediaStats,
} from "@/data/admin/media.data";
import type { MediaFile, MediaFolder } from "@/data/admin/media.data";

import CreateFolderDialog from "./CreateFolderDialog";
import MediaCard from "./MediaCard";
import MediaPreviewPanel from "./MediaPreviewPanel";
import MediaTabs from "./MediaTabs";
import MediaUploadDialog from "./MediaUploadDialog";

const timeOptions = [
  { value: "", label: "Tất cả thời gian" },
  { value: "today", label: "Hôm nay" },
  { value: "7d", label: "7 ngày qua" },
  { value: "30d", label: "30 ngày qua" },
];

const MediaPage = () => {
  const [files, setFiles] = useState<MediaFile[]>(mediaFiles);
  const [folders, setFolders] = useState<MediaFolder[]>(mediaFolders);

  const [search, setSearch] = useState("");
  const [kind, setKind] = useState("all");
  const [folderId, setFolderId] = useState("");
  const [time, setTime] = useState("");

  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [activeId, setActiveId] = useState<number | null>(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [folderOpen, setFolderOpen] = useState(false);
  const [deleteTargets, setDeleteTargets] = useState<MediaFile[]>([]);

  /* ---------------- lọc ---------------- */

  const filtered = useMemo(
    () =>
      files.filter((f) => {
        if (search && !f.name.toLowerCase().includes(search.toLowerCase()))
          return false;
        if (kind !== "all" && f.kind !== kind) return false;
        if (folderId && f.folderId !== Number(folderId)) return false;
        if (time === "today" && f.uploadedDaysAgo > 0) return false;
        if (time === "7d" && f.uploadedDaysAgo > 7) return false;
        if (time === "30d" && f.uploadedDaysAgo > 30) return false;
        return true;
      }),
    [files, search, kind, folderId, time],
  );

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const tabs = useMemo(
    () => [
      { value: "all", label: "Tất cả", count: files.length },
      {
        value: "image",
        label: "Hình ảnh",
        count: files.filter((f) => f.kind === "image").length,
      },
      {
        value: "video",
        label: "Video",
        count: files.filter((f) => f.kind === "video").length,
      },
      {
        value: "document",
        label: "Tài liệu",
        count: files.filter((f) => f.kind === "document").length,
      },
    ],
    [files],
  );

  const activeFile = files.find((f) => f.id === activeId) ?? null;
  const activeFolder = folders.find((f) => f.id === activeFile?.folderId);
  const selectedFiles = files.filter((f) => selected.has(f.id));

  /* ---------------- hành động ---------------- */

  const resetFilters = () => {
    setSearch("");
    setKind("all");
    setFolderId("");
    setTime("");
    setPage(1);
  };

  const copyPath = async (file: MediaFile) => {
    try {
      await navigator.clipboard.writeText(fileUrl(file));
    } catch {
      /* bỏ qua trên môi trường không hỗ trợ clipboard */
    }
  };

  const download = (file: MediaFile) => {
    const a = document.createElement("a");
    a.href = file.thumbnail ?? fileUrl(file);
    a.download = file.name;
    a.click();
  };

  const confirmDelete = () => {
    const ids = new Set(deleteTargets.map((f) => f.id));
    setFiles((prev) => prev.filter((f) => !ids.has(f.id)));
    setSelected((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.delete(id));
      return next;
    });
    if (activeId && ids.has(activeId)) setActiveId(null);
    setDeleteTargets([]);
  };

  const createFolder = (data: { name: string; description: string }) => {
    setFolders((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((f) => f.id)) + 1,
        name: data.name,
        description: data.description,
      },
    ]);
  };

  const onUploaded = (
    picked: { name: string; ext: string; size: number }[],
  ) => {
    const targetFolder = folders[0];
    const next: MediaFile[] = picked.map((p, i) => {
      const ext = p.ext.toLowerCase();
      const fileKind: MediaFile["kind"] = ["mp4", "mov", "webm"].includes(ext)
        ? "video"
        : [
              "pdf",
              "doc",
              "docx",
              "xls",
              "xlsx",
              "ppt",
              "pptx",
              "txt",
              "zip",
            ].includes(ext)
          ? "document"
          : "image";
      return {
        id: 1000 + i,
        name: p.name,
        kind: fileKind,
        folderId: targetFolder?.id ?? 1,
        ext: p.ext,
        sizeBytes: p.size,
        uploadedAt: "15/11/2026",
        uploadedDaysAgo: 0,
      };
    });
    setFiles((prev) => [...next, ...prev]);
  };

  /* ---------------- empty state ---------------- */

  const emptyInfo = (() => {
    if (files.length === 0)
      return {
        title: "Thư viện chưa có file.",
        description:
          "Bạn chưa tải lên file nào. Hãy bấm “Tải file lên” để bắt đầu xây dựng thư viện media.",
      };
    if (search)
      return {
        title: "Không tìm thấy file theo từ khóa.",
        description: `Không có file nào khớp với “${search}”. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.`,
      };
    if (kind !== "all")
      return {
        title: "Không có file trong loại đã chọn.",
        description:
          "Loại file đang chọn hiện chưa có file nào. Hãy chọn loại khác hoặc tải file lên.",
      };
    if (folderId)
      return {
        title: "Không có file trong thư mục đang xem.",
        description:
          "Thư mục này hiện chưa có file nào. Hãy tải file lên hoặc chọn thư mục khác.",
      };
    return {
      title: "Không có file nào.",
      description: "Chưa có file nào khớp với bộ lọc hiện tại.",
    };
  })();

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Thư viện Media"]} />

      <PageHeader
        icon={<FaImages />}
        title="Thư viện Media"
        desc="Quản lý hình ảnh, video và tài liệu được sử dụng trong hệ thống."
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="default" onClick={() => setFolderOpen(true)}>
              <FaFolderPlus /> Tạo thư mục
            </Button>
            <Button onClick={() => setUploadOpen(true)}>
              <FaUpload /> Tải file lên
            </Button>
          </div>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {mediaStats.map((s) => (
          <StatCard
            key={s.title}
            icon={
              s.title === "Hình ảnh" ? (
                <FaImages />
              ) : s.title === "Video" ? (
                <FaFileVideo />
              ) : s.title === "Tài liệu" ? (
                <FaFilePdf />
              ) : (
                <FaFileAlt />
              )
            }
            title={s.title}
            value={s.value}
            label={s.desc}
            color={s.color}
          />
        ))}
      </div>

      {/* toolbar + tabs */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc file"
          desc="Lọc nhanh theo loại file, thư mục và thời gian tải lên."
          placeholder="Tìm kiếm theo tên file..."
          searchFirst
          search={search}
          onSearch={(v) => {
            setSearch(v);
            setPage(1);
          }}
          onReset={resetFilters}
          resetLabel="Đặt lại bộ lọc"
          fields={[
            {
              label: "Loại file",
              value: kind,
              onChange: (v) => {
                setKind(v);
                setPage(1);
              },
              options: [
                { value: "all", label: "Tất cả loại file" },
                { value: "image", label: "Hình ảnh" },
                { value: "video", label: "Video" },
                { value: "document", label: "Tài liệu" },
              ],
            },
            {
              label: "Thư mục",
              value: folderId,
              onChange: (v) => {
                setFolderId(v);
                setPage(1);
              },
              options: [
                { value: "", label: "Tất cả thư mục" },
                ...folders.map((f) => ({ value: String(f.id), label: f.name })),
              ],
            },
            {
              label: "Thời gian",
              value: time,
              onChange: (v) => {
                setTime(v);
                setPage(1);
              },
              options: timeOptions,
            },
          ]}
        />

        <div className="mt-3">
          <MediaTabs
            tabs={tabs}
            value={kind}
            onChange={(v) => {
              setKind(v);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* thanh thao tác hàng loạt */}
      <BulkActionBar
        count={selected.size}
        unit="file"
        clearIcon={<FaTimes />}
        onClear={() => setSelected(new Set())}
        actions={[
          {
            label: "Tải xuống",
            icon: <FaDownload />,
            onClick: () => selectedFiles.forEach(download),
          },
          {
            label: "Xóa",
            icon: <FaTrash />,
            danger: true,
            onClick: () => setDeleteTargets(selectedFiles),
          },
        ]}
      />

      {/* grid + panel */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <div className="border-b border-admin-line px-4 py-3">
            <div className="text-base font-bold text-admin-ink">
              Danh sách file
            </div>
            <div className="text-xs text-admin-muted">
              Chọn một file để xem thông tin chi tiết ở bên cạnh.
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={<FaImages />}
              title={emptyInfo.title}
              description={emptyInfo.description}
              action={
                <Button variant="default" onClick={resetFilters}>
                  Đặt lại bộ lọc
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
              {paged.map((f) => (
                <MediaCard
                  key={f.id}
                  file={f}
                  checked={selected.has(f.id)}
                  onToggle={() =>
                    setSelected((prev) => {
                      const next = new Set(prev);
                      if (next.has(f.id)) next.delete(f.id);
                      else next.add(f.id);
                      return next;
                    })
                  }
                  onOpen={() => setActiveId(f.id)}
                  onCopy={() => copyPath(f)}
                  onDownload={() => download(f)}
                  onDelete={() => setDeleteTargets([f])}
                />
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <TablePagination
              total={filtered.length}
              unit="file"
              page={page}
              pageSize={pageSize}
              onPage={setPage}
              onPageSize={(n) => {
                setPageSize(n);
                setPage(1);
              }}
            />
          )}
        </Card>

        <MediaPreviewPanel
          file={activeFile}
          folder={activeFolder}
          onClose={() => setActiveId(null)}
          onEdit={() => setActiveId(activeId)}
          onCopy={() => activeFile && copyPath(activeFile)}
          onDownload={() => activeFile && download(activeFile)}
          onDelete={() => activeFile && setDeleteTargets([activeFile])}
        />
      </div>

      {/* dialogs */}
      <MediaUploadDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={onUploaded}
      />

      <CreateFolderDialog
        open={folderOpen}
        onClose={() => setFolderOpen(false)}
        onCreate={createFolder}
      />

      <ConfirmDialog
        open={deleteTargets.length > 0}
        type="deleteMedia"
        count={deleteTargets.length}
        unit="file"
        onClose={() => setDeleteTargets([])}
        onConfirm={confirmDelete}
      />
    </>
  );
};

export default MediaPage;
