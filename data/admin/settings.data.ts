export type SiteInfo = {
  siteName: string;
  orgName: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  address: string;
  logo: string;
  favicon: string;
};

export type Appearance = {
  logoHeader: string;
  logoFooter: string;
  defaultPostImage: string;
  postsPerPage: number;
  showFeatured: boolean;
  showLatest: boolean;
  showCategories: boolean;
};

export type PostSettings = {
  perPage: number;
  defaultStatus: string;
  allowComment: boolean;
  showAuthor: boolean;
  showDate: boolean;
  requireImage: boolean;
};

export type NotifySettings = {
  newPost: boolean;
  approvedPost: boolean;
  rejectedPost: boolean;
  newUser: boolean;
};

export type SecuritySettings = {
  autoLogout: string;
  alertNewDevice: boolean;
};

export type SettingsData = {
  site: SiteInfo;
  appearance: Appearance;
  posts: PostSettings;
  notify: NotifySettings;
  security: SecuritySettings;
};

/* ---------- dữ liệu mẫu ban đầu ---------- */
export const defaultSettings: SettingsData = {
  site: {
    siteName: "Giáo phận Vinh",
    orgName: "Giáo phận Vinh",
    description:
      "Trang thông tin chính thức của Giáo phận Vinh, cập nhật tin tức, phụng vụ, giáo hạt và các hoạt động mục vụ.",
    url: "https://giaophanvinh.vn",
    email: "vanphong@giaophanvinh.vn",
    phone: "0238 384 6789",
    address: "Số 1 Lê Lợi, phường Vinh, tỉnh Nghệ An",
    logo: "/logo.webp",
    favicon: "",
  },

  appearance: {
    logoHeader: "/logo.webp",
    logoFooter: "/logo.webp",
    defaultPostImage: "/main-1.webp",
    postsPerPage: 10,
    showFeatured: true,
    showLatest: true,
    showCategories: true,
  },

  posts: {
    perPage: 10,
    defaultStatus: "draft",
    allowComment: true,
    showAuthor: true,
    showDate: true,
    requireImage: false,
  },

  notify: {
    newPost: true,
    approvedPost: true,
    rejectedPost: false,
    newUser: true,
  },

  security: {
    autoLogout: "30",
    alertNewDevice: true,
  },
};

/* ---------- danh sách nhóm cài đặt ---------- */
export type SettingsTab = {
  key: keyof SettingsData;
  label: string;
  desc: string;
};

export const settingsTabs: SettingsTab[] = [
  {
    key: "site",
    label: "Thông tin website",
    desc: "Tên, logo, favicon và thông tin liên hệ.",
  },
  {
    key: "appearance",
    label: "Giao diện website",
    desc: "Ảnh mặc định và các khu vực hiển thị.",
  },
  {
    key: "posts",
    label: "Bài viết",
    desc: "Thiết lập mặc định khi tạo và hiển thị bài viết.",
  },
  {
    key: "notify",
    label: "Thông báo",
    desc: "Cấu hình các loại thông báo trong CMS.",
  },
  {
    key: "security",
    label: "Bảo mật",
    desc: "Mật khẩu, phiên đăng nhập và tùy chọn bảo mật.",
  },
];

/* ---------- options dùng chung ---------- */
export const postStatusOptions = [
  { value: "draft", label: "Bản nháp" },
  { value: "pending", label: "Chờ duyệt" },
  { value: "published", label: "Đã xuất bản" },
];

export const autoLogoutOptions = [
  { value: "15", label: "15 phút" },
  { value: "30", label: "30 phút" },
  { value: "60", label: "1 giờ" },
  { value: "120", label: "2 giờ" },
];

/* ---------- thông tin phiên đăng nhập (mock) ---------- */
export const currentSession = {
  device: "Windows 11 - Chrome",
  browser: "Chrome 131",
  lastLogin: "15/11/2026, 08:30",
  status: "Đang hoạt động",
};
