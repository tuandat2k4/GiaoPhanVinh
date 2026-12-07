export type AdminNavItem = {
  href: string;
  label: string;
  icon: string;
  children?: { href: string; label: string }[];
};

export const adminNav: AdminNavItem[] = [
  { href: "/admin", label: "Tổng quan", icon: "dashboard" },
  {
    href: "/admin/posts",
    label: "Bài viết",
    icon: "posts",
    children: [
      { href: "/admin/posts", label: "Danh sách bài viết" },
      { href: "/admin/posts/create", label: "Thêm bài viết" },
      { href: "/admin/posts/trash", label: "Thùng rác" },
    ],
  },
  {
    href: "/admin/categories",
    label: "Chuyên mục",
    icon: "categories",
    children: [
      { href: "/admin/categories/create", label: "Thêm chuyên mục" },
      { href: "/admin/categories/trash", label: "Thùng rác" },
    ],
  },
  { href: "/admin/media", label: "Thư viện Media", icon: "media" },
  { href: "/admin/calendar", label: "Lịch phụng vụ", icon: "calendar" },
  { href: "/admin/dioceses", label: "Giáo hạt – Giáo xứ", icon: "dioceses" },
  {
    href: "/admin/users",
    label: "Người dùng",
    icon: "users",
    children: [{ href: "/admin/users/create", label: "Thêm người dùng" }],
  },
  { href: "/admin/settings", label: "Cài đặt", icon: "settings" },
];
