"use client";

const PreviewModal = ({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: {
    title: string;
    excerpt: string;
    content: string;
    image: string;
    author: string;
    category: string;
  };
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            Xem trước bài viết
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-admin-muted hover:bg-admin-bg"
          >
            Đóng
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          <p className="m-0 text-xs font-semibold text-admin-teal">
            {data.category}
          </p>
          <h1 className="mb-2 mt-1 text-2xl font-bold text-admin-ink">
            {data.title || "Tiêu đề bài viết"}
          </h1>
          <p className="m-0 mb-4 text-sm text-admin-muted">
            {data.author} · {data.excerpt}
          </p>

          {data.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.image}
              alt={data.title}
              className="mb-4 w-full rounded-lg object-cover"
            />
          )}

          <div
            className="prose-editor text-sm leading-7 text-admin-ink"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
