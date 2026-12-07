"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaEye, FaPaperPlane, FaSave } from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import PageHeader from "@/components/admin/ui/PageHeader";
import RichTextEditor from "@/components/admin/posts/RichTextEditor";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import { categoriesApi } from "@/services/api/categories";
import type { Category } from "@/services/api/categories";
import { postsApi } from "@/services/api/posts";
import { slugify } from "@/lib/slugify";
import PreviewModal from "./PreviewModal";
import { useToast } from "../ui/ToastProvider";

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

const authors = [
  "Văn phòng TGM",
  "Ban Truyền thông",
  "Ban Mục vụ",
  "Ban Phụng vụ",
  "Ban Suy niệm",
  "Ban Giáo hạt",
];

const selectCls =
  "h-10 w-full rounded-lg border border-admin-line bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal";

const toDateInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const toTimeInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

const PostForm = ({ postId }: { postId?: number }) => {
  const toast = useToast();
  const router = useRouter();
  const isEdit = typeof postId === "number";

  const [form, setForm] = useState<Form>(initial);
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    categoriesApi
      .list()
      .then(setCategories)
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (!isEdit) return;

    postsApi
      .get(postId)
      .then((p) => {
        setForm({
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          content: p.content,
          metaTitle: p.meta_title,
          metaDescription: p.meta_description,
          keywords: p.keywords,
          category: p.category_id ? String(p.category_id) : "",
          subCategory: "",
          tags: p.tags,
          author: p.author,
          altText: p.alt_text,
          status: p.status,
          publishDate: toDateInput(p.published_at) || initial.publishDate,
          publishTime: toTimeInput(p.published_at) || initial.publishTime,
          scheduled: false,
          featured: p.featured,
          showHome: p.show_home,
          allowComment: p.allow_comment,
        });
        setImage(p.image);
        setSlugTouched(true);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Không tải được bài viết. Có thể bài viết đã bị xóa.");
      })
      .finally(() => setLoading(false));
  }, [isEdit, postId]);

  useEffect(() => {
    if (isEdit) return;
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    try {
      setForm({ ...initial, ...JSON.parse(raw) });
      setSlugTouched(true);
    } catch {
      return;
    }
  }, [isEdit]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setTitle = (value: string) =>
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "Vui lòng nhập tiêu đề bài viết.";
    if (!form.slug.trim()) next.slug = "Slug không được để trống.";
    if (!form.category && !form.subCategory)
      next.category = "Vui lòng chọn chuyên mục chính.";
    if (!form.author) next.author = "Vui lòng chọn tác giả.";
    setErrors(next);
    return next;
  };

  const saveDraft = () => {
    if (isEdit) return;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    setMessage("Đã lưu bản nháp trên trình duyệt này.");
  };

  const buildPayload = () => {
    const categoryId = form.subCategory
      ? Number(form.subCategory)
      : form.category
        ? Number(form.category)
        : null;

    const publishedAt =
      form.status === "published" && form.publishDate
        ? new Date(
            `${form.publishDate}T${form.publishTime || "00:00"}`,
          ).toISOString()
        : null;

    return {
      title: form.title.trim(),
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content,
      image,
      alt_text: form.altText.trim(),
      category_id: categoryId,
      author: form.author,
      tags: form.tags.trim(),
      meta_title: form.metaTitle.trim(),
      meta_description: form.metaDescription.trim(),
      keywords: form.keywords.trim(),
      status: form.status,
      featured: form.featured,
      show_home: form.showHome,
      allow_comment: form.allowComment,
      published_at: publishedAt,
    };
  };

  const save = async () => {
    const next = validate();
    if (Object.keys(next).length > 0) {
      setMessage("Vui lòng kiểm tra lại các trường bắt buộc.");
      titleRef.current?.focus();
      document
        .querySelector("[data-error='true']")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSaving(true);
    try {
      const payload = buildPayload();

      if (isEdit) {
        await postsApi.update(postId, payload);
        toast.success("Đã cập nhật bài viết thành công.");
      } else {
        await postsApi.create(payload);
        localStorage.removeItem(DRAFT_KEY);
        toast.success("Đã lưu bài viết thành công.");
        setTimeout(() => router.push("/admin/posts"), 1200);
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Lỗi khi lưu bài viết.",
      );
    } finally {
      setSaving(false);
    }
  };

  const parentCategories = categories.filter((c) => c.parent_id === null);

  const subCategories = categories.filter(
    (c) => c.parent_id !== null && c.parent_id === Number(form.category),
  );

  if (loading) {
    return (
      <p className="py-20 text-center text-sm text-admin-muted">
        Đang tải bài viết...
      </p>
    );
  }

  return (
    <>
      <Breadcrumbs
        items={[
          "Trang chủ",
          "Bài viết",
          isEdit ? "Sửa bài viết" : "Thêm bài viết",
        ]}
      />

      <PageHeader
        icon={<FaPaperPlane />}
        title={isEdit ? "Sửa bài viết" : "Thêm bài viết"}
        desc="Soạn thảo và đăng tải nội dung mới lên website Giáo phận Vinh."
        action={
          <div className="flex flex-wrap gap-2">
            <Button href="/admin/posts" variant="default">
              <FaArrowLeft /> Quay lại
            </Button>
            <Button variant="default" onClick={() => setPreview(true)}>
              <FaEye /> Xem trước
            </Button>
            {!isEdit && (
              <Button variant="soft" onClick={saveDraft}>
                <FaSave /> Lưu nháp
              </Button>
            )}
            <Button onClick={save} disabled={saving}>
              <FaPaperPlane /> {isEdit ? "Lưu thay đổi" : "Đăng bài"}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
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
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h2 className="mb-4 text-base font-bold text-admin-ink">
              Ảnh đại diện
            </h2>

            <ImageUploader image={image} onChange={setImage} />

            <div className="mt-4">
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
            </div>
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
                {parentCategories.map((c) => (
                  <option key={c.id} value={String(c.id)}>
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
                  <option key={s.id} value={String(s.id)}>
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
            categories.find(
              (c) => String(c.id) === (form.subCategory || form.category),
            )?.name ?? "Chưa phân loại",
        }}
      />
    </>
  );
};

export default PostForm;
