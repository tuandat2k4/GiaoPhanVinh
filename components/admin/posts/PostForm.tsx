"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaEye,
  FaPaperPlane,
  FaSave,
  FaTrash,
  FaUpload,
} from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import FormField from "@/components/admin/ui/FormField";
import PageHeader from "@/components/admin/ui/PageHeader";
import RichTextEditor from "@/components/admin/posts/RichTextEditor";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import { authors, categories } from "@/data/admin/categories.data";
import { slugify } from "@/lib/slugify";
import PreviewModal from "./PreviewModal";

type Form = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  category: string;
  subCategory: string;
  tags: string;
  author: string;
  altText: string;
  status: "draft" | "pending" | "published";
  publishDate: string;
  publishTime: string;
  scheduled: boolean;
  featured: boolean;
  showHome: boolean;
  allowComment: boolean;
};

const initial: Form = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  category: "",
  subCategory: "",
  tags: "",
  author: "",
  altText: "",
  status: "draft",
  publishDate: "2026-11-12",
  publishTime: "08:00",
  scheduled: false,
  featured: false,
  showHome: true,
  allowComment: true,
};

const DRAFT_KEY = "gpv.post.draft";

const selectCls =
  "h-10 w-full rounded-lg border border-admin-line bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal";

const PostForm = () => {
  const [form, setForm] = useState<Form>(initial);
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  // nạp bản nháp đã lưu
  useEffect(() => {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    try {
      setForm({ ...initial, ...JSON.parse(raw) });
      setSlugTouched(true);
    } catch {
      /* bỏ qua */
    }
  }, []);

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setTitle = (value: string) =>
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));

  const pickImage = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "Vui lòng nhập tiêu đề bài viết.";
    if (!form.slug.trim()) next.slug = "Slug không được để trống.";
    if (!form.category) next.category = "Vui lòng chọn chuyên mục chính.";
    if (!form.author) next.author = "Vui lòng chọn tác giả.";
    setErrors(next);
    return next;
  };

  const saveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    setMessage("Đã lưu bản nháp trên trình duyệt này.");
  };

  const publish = () => {
    const next = validate();
    if (Object.keys(next).length > 0) {
      setMessage("Vui lòng kiểm tra lại các trường bắt buộc.");
      titleRef.current?.focus();
      document
        .querySelector("[data-error='true']")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setMessage(
      "Bài viết đã sẵn sàng đăng (chưa có backend nên chưa lưu được).",
    );
  };

  const subCategories =
    categories.find((c) => c.slug === form.category)?.children ?? [];

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Bài viết", "Thêm bài viết"]} />

      <PageHeader
        icon={<FaPaperPlane />}
        title="Thêm bài viết"
        desc="Soạn thảo và đăng tải nội dung mới lên website Giáo phận Vinh."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/posts" variant="default">
              <FaArrowLeft /> Quay lại
            </Button>
            <Button variant="default" onClick={() => setPreview(true)}>
              <FaEye /> Xem trước
            </Button>
            <Button variant="soft" onClick={saveDraft}>
              <FaSave /> Lưu nháp
            </Button>
            <Button onClick={publish}>Đăng bài</Button>
          </div>
        }
      />

      {message && (
        <p className="mb-4 rounded-lg border border-admin-line bg-white px-4 py-2.5 text-sm text-admin-ink">
          {message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* ============ CỘT TRÁI ============ */}
        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Thông tin cơ bản
            </h2>

            <FormField label="Tiêu đề bài viết" required error={errors.title}>
              <TextInput
                value={form.title}
                onChange={setTitle}
                maxLength={200}
                placeholder="Nhập tiêu đề bài viết"
                invalid={!!errors.title}
                className="h-11"
              />
            </FormField>

            <FormField
              label="Slug URL"
              required
              error={errors.slug}
              hint="Tự động tạo từ tiêu đề, có thể chỉnh sửa thủ công."
            >
              <TextInput
                value={form.slug}
                onChange={(v) => {
                  setSlugTouched(true);
                  set("slug", v);
                }}
                placeholder="tu-de-bai-viet"
                invalid={!!errors.slug}
                className="h-11"
              />
            </FormField>

            <FormField
              label="Mô tả ngắn / Sapo"
              hint="Hiển thị dưới tiêu đề và dùng cho SEO."
            >
              <TextInput
                value={form.excerpt}
                onChange={(v) => set("excerpt", v)}
                rows={3}
                maxLength={160}
                placeholder="Tóm tắt nội dung bài viết..."
              />
            </FormField>
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Nội dung bài viết
            </h2>
            <RichTextEditor
              value={form.content}
              onChange={(html) => set("content", html)}
            />
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Tối ưu SEO
            </h2>

            <FormField
              label="Meta Title"
              hint="Khoảng 50-60 ký tự là tốt nhất cho Google."
            >
              <TextInput
                value={form.metaTitle}
                onChange={(v) => set("metaTitle", v)}
                maxLength={60}
                placeholder="Tiêu đề hiển thị trên Google"
              />
            </FormField>

            <FormField label="Meta Description" hint="Khoảng 140-160 ký tự.">
              <TextInput
                value={form.metaDescription}
                onChange={(v) => set("metaDescription", v)}
                rows={3}
                maxLength={160}
                placeholder="Mô tả ngắn xuất hiện dưới link trên Google"
              />
            </FormField>

            <FormField label="Từ khóa SEO" hint="Ngăn cách bằng dấu phẩy.">
              <TextInput
                value={form.keywords}
                onChange={(v) => set("keywords", v)}
                placeholder="giáo phận vinh, mục vụ, thánh lễ"
              />
            </FormField>

            <FormField label="URL Slug" hint="Đường dẫn chính thức của bài.">
              <TextInput value={form.slug} onChange={(v) => set("slug", v)} />
            </FormField>
          </Card>
        </div>

        {/* ============ CỘT PHẢI ============ */}
        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Ảnh đại diện
            </h2>

            {image ? (
              <div className="mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt="Ảnh xem trước"
                  className="mb-3 w-full rounded-lg border border-admin-line object-cover"
                />
                <div className="flex gap-2">
                  <Button variant="default" onClick={() => pickImage()}>
                    <FaUpload /> Thay đổi
                  </Button>
                  <Button variant="default" onClick={() => setImage("")}>
                    <FaTrash /> Xóa
                  </Button>
                </div>
              </div>
            ) : (
              <label className="mb-3 flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-gray-300 bg-admin-bg px-4 py-7 text-center">
                <FaUpload className="mb-2 text-2xl text-admin-muted" />
                <span className="text-sm font-semibold text-admin-ink">
                  Kéo thả ảnh vào đây
                </span>
                <span className="mt-1 text-xs text-admin-muted">
                  hoặc bấm để chọn từ thiết bị (JPG, PNG, WebP)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => pickImage(e.target.files?.[0])}
                />
              </label>
            )}

            <FormField
              label="Alt Text"
              hint="Mô tả ảnh cho SEO và trình đọc màn hình."
            >
              <TextInput
                value={form.altText}
                onChange={(v) => set("altText", v)}
                placeholder="Mô tả hình ảnh"
              />
            </FormField>
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Phân loại bài viết
            </h2>

            <FormField
              label="Chuyên mục chính"
              required
              error={errors.category}
            >
              <select
                className={selectCls}
                value={form.category}
                onChange={(e) => {
                  set("category", e.target.value);
                  set("subCategory", "");
                }}
              >
                <option value="">-- Chọn chuyên mục --</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Chuyên mục con">
              <select
                className={selectCls}
                value={form.subCategory}
                onChange={(e) => set("subCategory", e.target.value)}
                disabled={!subCategories.length}
              >
                <option value="">
                  {subCategories.length
                    ? "-- Chọn chuyên mục con --"
                    : "-- Không có --"}
                </option>
                {subCategories.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Tags" hint="Ngăn cách bằng dấu phẩy.">
              <TextInput
                value={form.tags}
                onChange={(v) => set("tags", v)}
                placeholder="thánh lễ, giáo xứ"
              />
            </FormField>

            {form.tags && (
              <div className="mb-4 flex flex-wrap gap-1.5">
                {form.tags
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((t) => (
                    <Badge key={t} color="blue">
                      {t}
                    </Badge>
                  ))}
              </div>
            )}

            <FormField label="Tác giả" required error={errors.author}>
              <select
                className={selectCls}
                value={form.author}
                onChange={(e) => set("author", e.target.value)}
              >
                <option value="">-- Chọn tác giả --</option>
                {authors.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </FormField>
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Xuất bản
            </h2>

            <FormField label="Trạng thái">
              <select
                className={selectCls}
                value={form.status}
                onChange={(e) =>
                  set("status", e.target.value as Form["status"])
                }
              >
                <option value="draft">Bản nháp</option>
                <option value="pending">Chờ duyệt</option>
                <option value="published">Đã xuất bản</option>
              </select>
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Ngày xuất bản">
                <input
                  type="date"
                  className={selectCls}
                  value={form.publishDate}
                  onChange={(e) => set("publishDate", e.target.value)}
                />
              </FormField>
              <FormField label="Giờ xuất bản">
                <input
                  type="time"
                  className={selectCls}
                  value={form.publishTime}
                  onChange={(e) => set("publishTime", e.target.value)}
                />
              </FormField>
            </div>

            <Switch
              checked={form.scheduled}
              onChange={(v) => set("scheduled", v)}
              label="Lên lịch đăng bài"
              desc="Tự động xuất bản vào ngày giờ đã chọn."
            />
          </Card>

          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Tùy chọn hiển thị
            </h2>
            <div className="flex flex-col gap-3.5">
              <Switch
                checked={form.featured}
                onChange={(v) => set("featured", v)}
                label="Bài viết nổi bật"
                desc="Hiển thị trong mục bài nổi bật."
              />
              <Switch
                checked={form.showHome}
                onChange={(v) => set("showHome", v)}
                label="Hiển thị trên trang chủ"
                desc="Bài sẽ xuất hiện ở trang chủ website."
              />
              <Switch
                checked={form.allowComment}
                onChange={(v) => set("allowComment", v)}
                label="Cho phép bình luận"
                desc="Giáo dân có thể gửi ý kiến về bài viết."
              />
            </div>
          </Card>
        </div>
      </div>

      <PreviewModal
        open={preview}
        onClose={() => setPreview(false)}
        data={{
          title: form.title,
          excerpt: form.excerpt,
          content: form.content,
          image,
          author: form.author || "Ban Truyền thông",
          category:
            categories.find((c) => c.slug === form.category)?.name ??
            "Chưa phân loại",
        }}
      />
    </>
  );
};

export default PostForm;
