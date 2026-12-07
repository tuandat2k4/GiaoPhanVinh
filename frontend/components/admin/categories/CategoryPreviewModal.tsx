"use client";

import { FaTimes } from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import StatusBadge from "@/components/admin/ui/StatusBadge";

type Data = {
  name: string;
  slug: string;
  parent: string;
  description: string;
  image: string;
  status: "active" | "hidden";
  showInMenu: boolean;
  featured: boolean;
};

const CategoryPreviewModal = ({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: Data;
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            Xem trước chuyên mục
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
          >
            <FaTimes />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          {data.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.image}
              alt={data.name || "Ảnh chuyên mục"}
              className="mb-4 w-full rounded-lg border border-admin-line object-cover"
            />
          ) : (
            <div className="mb-4 grid h-32 w-full place-items-center rounded-lg border border-dashed border-gray-300 bg-admin-bg text-xs text-admin-muted">
              Chưa có ảnh đại diện
            </div>
          )}

          <h3 className="m-0 text-lg font-bold text-admin-ink">
            {data.name || "Tên chuyên mục"}
          </h3>
          <p className="m-0 mt-0.5 text-xs text-gray-400">
            /{data.slug || "ten-chuyen-muc"}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={data.status} />
            <Badge color="blue">Chuyên mục cha: {data.parent}</Badge>
            {data.featured && <Badge color="orange">Nổi bật</Badge>}
            {data.showInMenu && <Badge color="green">Hiện trên menu</Badge>}
          </div>

          <p className="mt-3 mb-0 text-sm leading-6 text-gray-700">
            {data.description || "Chưa có mô tả cho chuyên mục này."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CategoryPreviewModal;
