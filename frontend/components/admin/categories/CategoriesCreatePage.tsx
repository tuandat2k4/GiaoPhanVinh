"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaCheck, FaEye, FaPlus } from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import PageHeader from "@/components/admin/ui/PageHeader";
import Select from "@/components/admin/ui/Select";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import { categoriesApi } from "@/services/api/categories";
import { slugify } from "@/lib/slugify";

import CategoryPreviewModal from "./CategoryPreviewModal";
import { useToast } from "../ui/ToastProvider";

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

const CategoriesCreatePage = () => {
  const toast = useToast();
  const router = useRouter();

  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [slugTouched, setSlugTouched] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);

  const [parentOptions, setParentOptions] = useState<
    { value: string; label: string }[]
  >([{ value: "", label: "Không có" }]);

  useEffect(() => {
    categoriesApi
      .list()
      .then((list) =>
        setParentOptions([
          { value: "", label: "Không có" },
          ...list
            .filter((c) => c.parent_id === null)
            .map((c) => ({ value: String(c.id), label: c.name })),
        ]),
      )
      .catch(console.error);
  }, []);

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setName = (value: string) =>
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));

  const hasData =
    form.name.trim() !== "" ||
    form.slug.trim() !== "" ||
    form.description.trim() !== "" ||
    form.image !== "";

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Vui lòng nhập tên chuyên mục.";
    if (!form.slug.trim()) next.slug = "Vui lòng nhập đường dẫn slug.";
    setErrors(next);
    return next;
  };

  const save = async () => {
    const next = validate();
    if (Object.keys(next).length > 0) {
      document
        .querySelector("[data-error='true']")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    try {
      await categoriesApi.create({
        name: form.name.trim(),
        slug: form.slug.trim(),
        parent_id: form.parent ? Number(form.parent) : null,
        status: form.status,
        sort_order: form.order,
        image: form.image,
        description: form.description.trim(),
        show_in_menu: form.showInMenu,
        featured: form.featured,
      });
      setSaved(true);
      toast.success("Đã tạo chuyên mục thành công.");
      setTimeout(() => router.push("/admin/categories"), 1200);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi server");
    }
  };

  const cancel = () => {
    if (hasData) setConfirmDiscard(true);
    else router.push("/admin/categories");
  };

  const parentName =
    parentOptions.find((o) => o.value === form.parent)?.label ?? "Không có";

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Chuyên mục", "Tạo chuyên mục"]} />

      <PageHeader
        icon={<FaPlus />}
        title="Tạo chuyên mục mới"
        desc="Thêm chuyên mục mới để tổ chức và phân loại nội dung trên website."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/categories" variant="default">
              <FaArrowLeft /> Quay lại
            </Button>
            <Button variant="default" onClick={() => setPreview(true)}>
              <FaEye /> Xem trước
            </Button>
            <Button onClick={save}>
              <FaCheck /> Lưu chuyên mục
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        {}
        <Card className="p-5">
          <h2 className="mb-4 text-base font-bold text-admin-ink">
            Thông tin cơ bản
          </h2>

          <div className="flex flex-col gap-4">
            <FormField label="Tên chuyên mục" required error={errors.name}>
              <TextInput
                value={form.name}
                onChange={setName}
                placeholder="Nhập tên chuyên mục"
                invalid={!!errors.name}
                className="h-11"
              />
            </FormField>

            <FormField
              label="Đường dẫn (Slug)"
              required
              error={errors.slug}
              hint="Tự động tạo từ tên chuyên mục, có thể chỉnh sửa thủ công."
            >
              <TextInput
                value={form.slug}
                onChange={(v) => {
                  setSlugTouched(true);
                  set("slug", v);
                }}
                placeholder="ten-chuyen-muc"
                invalid={!!errors.slug}
                className="h-11"
              />
            </FormField>

            {}
            <div className="-mt-2 rounded-lg border border-admin-line bg-admin-bg px-3 py-2 text-xs text-admin-muted">
              <span className="font-semibold text-admin-ink">URL: </span>
              <span className="break-all">
                https://giaophanvinh.vn/danh-muc/
                {form.slug || "ten-chuyen-muc"}
              </span>
            </div>

            <FormField label="Chuyên mục cha">
              <Select
                value={form.parent}
                onChange={(v) => set("parent", v)}
                options={parentOptions}
              />
            </FormField>

            <FormField label="Mô tả">
              <TextInput
                value={form.description}
                onChange={(v) => set("description", v)}
                rows={5}
                placeholder="Nhập mô tả cho chuyên mục..."
              />
            </FormField>
          </div>
        </Card>

        {}
        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Ảnh đại diện
            </h2>
            <ImageUploader
              image={form.image}
              onChange={(v) => set("image", v)}
            />
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Cấu hình chuyên mục
            </h2>

            <div className="flex flex-col gap-4">
              <FormField label="Trạng thái">
                <Select
                  value={form.status}
                  onChange={(v) => set("status", v as Form["status"])}
                  options={statusOptions}
                />
              </FormField>

              <FormField label="Thứ tự hiển thị">
                <TextInput
                  type="number"
                  value={String(form.order)}
                  onChange={(v) => set("order", Number(v) || 0)}
                  placeholder="1"
                />
              </FormField>

              <div className="flex flex-col gap-3.5">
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
          </Card>
        </div>
      </div>

      {}
      <Card className="mt-4 flex flex-wrap justify-end gap-2 p-4">
        <Button variant="default" onClick={cancel}>
          Hủy
        </Button>
        <Button onClick={save}>
          <FaCheck /> Lưu chuyên mục
        </Button>
      </Card>

      <CategoryPreviewModal
        open={preview}
        onClose={() => setPreview(false)}
        data={{
          name: form.name,
          slug: form.slug,
          parent: parentName,
          description: form.description,
          image: form.image,
          status: form.status,
          showInMenu: form.showInMenu,
          featured: form.featured,
        }}
      />

      <ConfirmDialog
        open={confirmDiscard}
        type="discard"
        onClose={() => setConfirmDiscard(false)}
        onConfirm={() => router.push("/admin/categories")}
      />
    </>
  );
};

export default CategoriesCreatePage;
