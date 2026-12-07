"use client";

import Button from "./Button";

const copy = {
  restore: {
    title: "Khôi phục bài viết?",
    desc: "Bạn có chắc chắn muốn khôi phục bài viết này? Sau khi khôi phục, bài viết sẽ xuất hiện trở lại trong danh sách bài viết.",
    confirm: "Khôi phục bài viết",
    tone: "primary" as const,
  },
  delete: {
    title: "Xóa bài viết vĩnh viễn?",
    desc: "Bài viết sẽ bị xóa hoàn toàn khỏi hệ thống và không thể khôi phục. Vui lòng kiểm tra kỹ trước khi tiếp tục.",
    confirm: "Xóa vĩnh viễn",
    tone: "danger" as const,
  },
  purge: {
    title: "Dọn sạch thùng rác?",
    desc: "Bạn đang chuẩn bị xóa toàn bộ bài viết trong thùng rác. Thao tác này không thể hoàn tác.",
    confirm: "Xác nhận xóa tất cả",
    tone: "danger" as const,
  },
  hide: {
    title: "Ẩn chuyên mục?",
    desc: "Chuyên mục này sẽ không còn hiển thị trên website. Bạn vẫn có thể bật lại bất cứ lúc nào.",
    confirm: "Xác nhận",
    tone: "primary" as const,
  },
  trash: {
    title: "Chuyển bài viết vào thùng rác?",
    desc: "Bài viết sẽ được chuyển vào thùng rác. Bạn có thể khôi phục lại nếu cần.",
    confirm: "Xóa bài viết",
    tone: "danger" as const,
  },
  show: {
    title: "Hiển thị chuyên mục?",
    desc: "Các chuyên mục đã chọn sẽ hiển thị trở lại trên website.",
    confirm: "Hiển thị",
    tone: "primary" as const,
  },
  publish: {
    title: "Xuất bản bài viết?",
    desc: "Các bài viết đã chọn sẽ chuyển sang trạng thái Đã xuất bản và hiển thị trên website.",
    confirm: "Xuất bản",
    tone: "primary" as const,
  },
  unpublish: {
    title: "Chuyển về bản nháp?",
    desc: "Các bài viết đã chọn sẽ chuyển sang trạng thái Bản nháp và không hiển thị trên website.",
    confirm: "Chuyển về nháp",
    tone: "primary" as const,
  },
  restoreCategory: {
    title: "Khôi phục chuyên mục?",
    desc: "Bạn có chắc chắn muốn khôi phục chuyên mục này? Sau khi khôi phục, chuyên mục sẽ xuất hiện trở lại trong danh sách chuyên mục.",
    confirm: "Khôi phục chuyên mục",
    tone: "primary" as const,
  },
  deleteCategory: {
    title: "Xóa chuyên mục vĩnh viễn?",
    desc: "Chuyên mục sẽ bị xóa hoàn toàn khỏi hệ thống và không thể khôi phục. Vui lòng kiểm tra kỹ trước khi tiếp tục.",
    confirm: "Xóa vĩnh viễn",
    tone: "danger" as const,
  },
  purgeCategory: {
    title: "Dọn sạch thùng rác?",
    desc: "Bạn đang chuẩn bị xóa toàn bộ chuyên mục trong thùng rác. Thao tác này không thể hoàn tác.",
    confirm: "Xác nhận xóa tất cả",
    tone: "danger" as const,
  },
  discard: {
    title: "Bỏ thay đổi?",
    desc: "Bạn đã nhập dữ liệu chưa lưu. Hủy thao tác này, các thông tin đã nhập sẽ bị mất.",
    confirm: "Bỏ thay đổi",
    tone: "danger" as const,
  },
  deleteMedia: {
    title: "Xóa file vĩnh viễn?",
    desc: "File sẽ bị xóa hoàn toàn khỏi hệ thống và không thể khôi phục. Vui lòng kiểm tra kỹ trước khi tiếp tục.",
    confirm: "Xóa vĩnh viễn",
    tone: "danger" as const,
  },
  lockUser: {
    title: "Khóa tài khoản?",
    desc: "Tài khoản sẽ không thể đăng nhập cho đến khi được mở khóa. Thông tin người dùng vẫn được giữ nguyên trong danh sách.",
    confirm: "Khóa tài khoản",
    tone: "primary" as const,
  },
  unlockUser: {
    title: "Mở khóa tài khoản?",
    desc: "Người dùng sẽ đăng nhập được trở lại với đầy đủ quyền theo vai trò đã được gán.",
    confirm: "Mở khóa",
    tone: "primary" as const,
  },
  deleteUser: {
    title: "Xóa người dùng?",
    desc: "Tài khoản sẽ bị xóa khỏi danh sách người dùng. Thao tác này không thể hoàn tác.",
    confirm: "Xóa người dùng",
    tone: "danger" as const,
  },
  deleteDiocese: {
    title: "Xóa Giáo hạt?",
    desc: "Giáo hạt sẽ bị xóa khỏi danh sách. Thao tác này không thể hoàn tác.",
    confirm: "Xóa Giáo hạt",
    tone: "danger" as const,
  },
};

const ConfirmDialog = ({
  open,
  type,
  count,
  unit,
  onClose,
  onConfirm,
}: {
  open: boolean;
  type?: keyof typeof copy;
  count?: number;
  unit?: string;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  if (!open) return null;
  const c = copy[type ?? "delete"];

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="border-b border-admin-line px-5 py-4">
          <h2 className="m-0 text-base font-bold text-admin-ink">{c.title}</h2>
        </div>

        <div className="px-5 py-4">
          <p className="m-0 text-sm leading-6 text-admin-muted">{c.desc}</p>
          {!!count && count > 1 && (
            <p className="mt-2 mb-0 text-sm font-semibold text-admin-ink">
              Số lượng: {count} {unit ?? "bài viết"}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
          <Button variant="default" onClick={onClose}>
            Hủy
          </Button>
          <Button variant={c.tone} onClick={onConfirm}>
            {c.confirm}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
