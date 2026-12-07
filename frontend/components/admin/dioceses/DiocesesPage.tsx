"use client";

import { useEffect, useState } from "react";
import {
  FaChurch,
  FaEllipsisH,
  FaEyeSlash,
  FaImage,
  FaPen,
  FaPlus,
  FaSave,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import FilterBar from "@/components/admin/ui/FilterBar";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatusBadge from "@/components/admin/ui/StatusBadge";
import TextInput from "@/components/admin/ui/TextInput";
import StatCard from "@/components/admin/ui/StatCard";

import { diocesesApi } from "@/api/dioceses";
import type { Diocese } from "@/api/dioceses";
import { slugify } from "@/lib/slugify";
import { useToast } from "../ui/ToastProvider";

const DiocesesPage = () => {
  const toast = useToast();
  const [list, setList] = useState<Diocese[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Diocese | null>(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const [deleteTarget, setDeleteTarget] = useState<Diocese | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setList(await diocesesApi.list());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = list.filter((d) => {
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (status && d.status !== status) return false;
    return true;
  });

  const reset = () => {
    setSearch("");
    setStatus("");
  };


  const openNew = () => {
    setEditing(null);
    setName("");
    setImage("");
    setError("");
    setOpen(true);
  };

  const openEdit = (d: Diocese) => {
    setEditing(d);
    setName(d.name);
    setImage(d.image);
    setError("");
    setOpen(true);
  };

  const save = async () => {
    if (!name.trim()) {
      setError("Vui lòng nhập tên Giáo hạt.");
      return;
    }

    try {
      if (editing) {
        await diocesesApi.update(editing.id, {
          name: name.trim(),
          image,
        });
        toast.success("Đã cập nhật Giáo hạt thành công.");
      } else {
        await diocesesApi.create({
          name: name.trim(),
          slug: slugify(name.trim()),
          image,
        });
        toast.success("Đã thêm Giáo hạt thành công.");
      }

      setList(await diocesesApi.list());
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    }
  };

  const toggleStatus = async (d: Diocese) => {
    try {
      await diocesesApi.update(d.id, {
        status: d.status === "active" ? "hidden" : "active",
      });
      toast.success(
        d.status === "active" ? "Đã ẩn Giáo hạt." : "Đã hiển thị Giáo hạt.",
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Lỗi server");
    }
  };

  const remove = (d: Diocese) => setDeleteTarget(d);

  const confirmRemove = async () => {
    if (!deleteTarget) return;
    try {
      await diocesesApi.remove(deleteTarget.id);
      setList(await diocesesApi.list());
      toast.success("Đã xoá Giáo hạt.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setDeleteTarget(null);
    }
  };

  const stats = [
    {
      title: "Tổng Giáo hạt",
      value: String(list.length),
      label: "Đang quản lý",
      color: "teal" as const,
    },
    {
      title: "Đang hiển thị",
      value: String(list.filter((d) => d.status === "active").length),
      label: "Trên website",
      color: "green" as const,
    },
    {
      title: "Chưa có hình ảnh",
      value: String(list.filter((d) => !d.image).length),
      label: "Cần bổ sung",
      color: "orange" as const,
    },
  ];

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Giáo hạt"]} />

      <PageHeader
        icon={<FaChurch />}
        title="Quản lý Giáo hạt"
        desc="Danh sách Giáo hạt và hình ảnh hiển thị trên website Giáo phận Vinh."
        action={
          <Button onClick={openNew}>
            <FaPlus /> Thêm Giáo hạt
          </Button>
        }
      />

      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <StatCard
            key={s.title}
            icon={<FaChurch />}
            title={s.title}
            value={s.value}
            label={s.label}
            color={s.color}
          />
        ))}
      </div>

      
      <div className="mt-5">
        <FilterBar
          searchFirst
          title="Tìm kiếm Giáo hạt"
          placeholder="Nhập tên Giáo hạt..."
          search={search}
          onSearch={setSearch}
          onReset={reset}
          resetLabel="Đặt lại"
          fields={[
            {
              label: "Trạng thái",
              value: status,
              onChange: setStatus,
              options: [
                { value: "", label: "Tất cả trạng thái" },
                { value: "active", label: "Đang hiển thị" },
                { value: "hidden", label: "Đang ẩn" },
              ],
            },
          ]}
        />
      </div>

      
      {loading ? (
        <Card className="mt-4">
          <p className="m-0 text-sm text-admin-muted">Đang tải dữ liệu...</p>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="mt-4">
          <EmptyState
            icon={<FaChurch />}
            title={
              list.length === 0
                ? "Chưa có Giáo hạt nào."
                : "Không tìm thấy Giáo hạt."
            }
            description={
              list.length === 0
                ? "Bạn chưa tạo Giáo hạt nào. Bấm “Thêm Giáo hạt” để bắt đầu."
                : "Không có Giáo hạt nào khớp với bộ lọc hiện tại."
            }
            action={
              <Button variant="default" onClick={reset}>
                Đặt lại bộ lọc
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((d) => (
            <div
              key={d.id}
              className="overflow-hidden rounded-[10px] border border-admin-line bg-white shadow-[0_2px_8px_rgba(25,48,75,0.04)]"
            >
              
              <div className="relative h-40 bg-admin-bg">
                {d.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="grid h-40 w-full place-items-center text-gray-300">
                    <FaImage className="text-3xl" />
                  </div>
                )}

                
                <details className="absolute top-2 right-2">
                  <summary className="grid h-7 w-7 cursor-pointer list-none place-items-center rounded-lg border border-admin-line bg-white text-xs text-gray-600 hover:bg-admin-bg">
                    <FaEllipsisH />
                  </summary>
                  <div className="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-lg border border-admin-line bg-white py-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() => openEdit(d)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                    >
                      <FaPen /> Chỉnh sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStatus(d)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-admin-bg"
                    >
                      <FaEyeSlash />
                      {d.status === "active" ? "Ẩn" : "Hiện"}
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(d)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <FaTrash /> Xóa
                    </button>
                  </div>
                </details>
              </div>

              
              <div className="p-3">
                <p
                  className="m-0 truncate text-sm font-bold text-admin-ink"
                  title={d.name}
                >
                  {d.name}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <StatusBadge status={d.status} />
                  {d.image ? (
                    <span className="text-[11px] text-gray-400">
                      Có hình ảnh
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-orange-500">
                      Chưa có hình ảnh
                    </span>
                  )}
                </div>

                
                <Button
                  variant="default"
                  className="mt-3 w-full"
                  onClick={() => openEdit(d)}
                >
                  <FaImage /> {d.image ? "Đổi ảnh" : "Thêm ảnh"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
              <h2 className="m-0 text-base font-bold text-admin-ink">
                {editing ? "Sửa Giáo hạt" : "Thêm Giáo hạt"}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col gap-4 px-5 py-4">
              <FormField label="Tên Giáo hạt" required error={error}>
                <TextInput
                  value={name}
                  onChange={setName}
                  placeholder="Ví dụ: Giáo hạt Vinh"
                  invalid={!!error}
                />
              </FormField>

              <FormField
                label="Hình ảnh đại diện"
                hint="Ảnh hiển thị khi người dùng nhấn vào Giáo hạt trên website."
              >
                <ImageUploader image={image} onChange={setImage} />
              </FormField>
            </div>

            <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
              <Button variant="default" onClick={() => setOpen(false)}>
                Hủy
              </Button>
              <Button onClick={save}>
                <FaSave /> Lưu
              </Button>
            </div>
          </div>
        </div>
      )}

      
      <ConfirmDialog
        open={deleteTarget !== null}
        type="deleteDiocese"
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmRemove}
      />
    </>
  );
};

export default DiocesesPage;
