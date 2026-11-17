export type SubCategory = { name: string; slug: string };

export type Category = {
  id: number;
  name: string;
  slug: string;
  children: SubCategory[];
};

export const categories: Category[] = [
  {
    id: 1,
    name: "Thời sự",
    slug: "thoi-su",
    children: [
      { name: "Văn phòng TGM - Các ban Mục vụ", slug: "van-phong-tgm" },
      { name: "Sinh hoạt Mục vụ Giáo phận", slug: "sinh-hoat-muc-vu" },
      { name: "Giáo hội Công giáo", slug: "giao-hoi-cong-giao" },
    ],
  },
  {
    id: 2,
    name: "Mục vụ",
    slug: "muc-vu",
    children: [
      { name: "Hôn nhân - Gia đình", slug: "hon-nhan-gia-dinh" },
      { name: "Truyền thông xã hội", slug: "truyen-thong-xa-hoi" },
      { name: "Loan báo Tin Mừng", slug: "loan-bao-tin-mung" },
      { name: "Văn hóa - Nghệ thuật - Thánh nhạc", slug: "van-hoa-nghe-thuat" },
      { name: "Bác ái xã hội - Caritas", slug: "bac-ai-xa-hoi" },
      { name: "Dòng tu - Hội đoàn", slug: "dong-tu-hoi-doan" },
      {
        name: "Giáo dục Kitô giáo - Chủng viện - Ơn gọi",
        slug: "giao-duc-cong-giao",
      },
      { name: "Kinh Thánh - Giáo lý Đức tin", slug: "kinh-thanh-giao-ly" },
      { name: "Giới trẻ - Sinh viên - Di dân", slug: "gioi-tre-sinh-vien" },
    ],
  },
  {
    id: 3,
    name: "Phụng vụ",
    slug: "phung-vu",
    children: [
      { name: "Các giờ kinh phụng vụ", slug: "cac-gio-kinh" },
      { name: "Lịch phụng vụ Giáo phận", slug: "lich-phung-vu" },
      { name: "Thánh trong ngày", slug: "thanh-trong-ngay" },
    ],
  },
  {
    id: 4,
    name: "Suy niệm",
    slug: "suy-niem",
    children: [
      { name: "Suy tư - Chia sẻ", slug: "suy-tu-chia-se" },
      { name: "Suy niệm hằng ngày", slug: "suy-niem-hang-ngay" },
      { name: "Suy niệm Chúa Nhật & Lễ trọng", slug: "suy-niem-chua-nhat" },
      { name: "Gương chứng nhân", slug: "guong-chung-nhan" },
    ],
  },
  { id: 5, name: "Giáo hạt - Giáo xứ", slug: "giao-hat-giao-xu", children: [] },
  {
    id: 6,
    name: "Giới thiệu",
    slug: "gioi-thieu",
    children: [
      { name: "Sơ lược về Giáo phận", slug: "so-luoc-ve-giao-phan" },
      { name: "Tổ chức - Điều hành", slug: "to-chuc-dieu-hanh" },
      { name: "Giám mục", slug: "giam-muc" },
      { name: "Linh mục", slug: "linh-muc" },
    ],
  },
  {
    id: 7,
    name: "Media",
    slug: "media",
    children: [
      { name: "Hình ảnh sinh hoạt Giáo phận", slug: "hinh-anh-sinh-hoat" },
      { name: "Kênh Youtube Giáo phận Vinh", slug: "kenh-youtube" },
      { name: "Thánh ca", slug: "thanh-ca" },
    ],
  },
];

export const authors = [
  "Văn phòng TGM",
  "Ban Truyền thông",
  "Ban Mục vụ",
  "Ban Phụng vụ",
  "Ban Suy niệm",
  "Ban Giáo hạt",
];

// data cho phần admin/categories - chuyên mục
export type CategoryRow = {
  id: number;
  name: string;
  slug: string;
  parent?: string;
  postCount: number;
  status: "active" | "hidden";
  order: number;
  createdAt: string;
};
export const categoryRows: CategoryRow[] = [
  {
    id: 1,
    name: "Thời sự",
    slug: "thoi-su",
    postCount: 86,
    status: "active",
    order: 1,
    createdAt: "12/01/2026",
  },
  {
    id: 2,
    name: "Mục vụ",
    slug: "muc-vu",
    postCount: 120,
    status: "active",
    order: 2,
    createdAt: "12/01/2026",
  },
  {
    id: 21,
    name: "Hôn nhân - Gia đình",
    slug: "hon-nhan-gia-dinh",
    parent: "Mục vụ",
    postCount: 32,
    status: "active",
    order: 1,
    createdAt: "15/01/2026",
  },
  {
    id: 22,
    name: "Truyền thông xã hội",
    slug: "truyen-thong-xa-hoi",
    parent: "Mục vụ",
    postCount: 18,
    status: "active",
    order: 2,
    createdAt: "15/01/2026",
  },
  {
    id: 23,
    name: "Loan báo Tin Mừng",
    slug: "loan-bao-tin-mung",
    parent: "Mục vụ",
    postCount: 24,
    status: "active",
    order: 3,
    createdAt: "16/01/2026",
  },
  {
    id: 3,
    name: "Phụng vụ",
    slug: "phung-vu",
    postCount: 74,
    status: "active",
    order: 3,
    createdAt: "12/01/2026",
  },
  {
    id: 4,
    name: "Suy niệm",
    slug: "suy-niem",
    postCount: 44,
    status: "hidden",
    order: 4,
    createdAt: "12/01/2026",
  },
  {
    id: 5,
    name: "Giáo hạt - Giáo xứ",
    slug: "giao-hat-giao-xu",
    postCount: 28,
    status: "active",
    order: 5,
    createdAt: "20/01/2026",
  },
  {
    id: 6,
    name: "Giới thiệu",
    slug: "gioi-thieu",
    postCount: 12,
    status: "active",
    order: 6,
    createdAt: "20/01/2026",
  },
  {
    id: 7,
    name: "Media",
    slug: "media",
    postCount: 18,
    status: "hidden",
    order: 7,
    createdAt: "22/01/2026",
  },
];

// data cho phần admin/categories/trash - thùng rác của chuyên mục
// ============ thùng rác chuyên mục ============
export type TrashedCategory = {
  id: number;
  name: string;
  slug: string;
  parent?: string;
  level: "parent" | "child";
  postCount: number;
  deletedBy: string;
  deletedAt: string;
  deletedTime: string;
  daysLeft: number;
};

export const trashedCategories: TrashedCategory[] = [
  {
    id: 31,
    name: "Hôn nhân - Gia đình",
    slug: "hon-nhan-gia-dinh",
    parent: "Mục vụ",
    level: "child",
    postCount: 32,
    deletedBy: "Phan Văn Đạt",
    deletedAt: "12/11/2026",
    deletedTime: "09:30 AM",
    daysLeft: 20,
  },
  {
    id: 32,
    name: "Truyền thông xã hội",
    slug: "truyen-thong-xa-hoi",
    parent: "Mục vụ",
    level: "child",
    postCount: 18,
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "11/11/2026",
    deletedTime: "02:15 PM",
    daysLeft: 18,
  },
  {
    id: 33,
    name: "Loan báo Tin Mừng",
    slug: "loan-bao-tin-mung",
    parent: "Mục vụ",
    level: "child",
    postCount: 24,
    deletedBy: "Trần Minh Quân",
    deletedAt: "10/11/2026",
    deletedTime: "10:05 AM",
    daysLeft: 5,
  },
  {
    id: 34,
    name: "Giáo hội Công giáo",
    slug: "giao-hoi-cong-giao",
    parent: "Thời sự",
    level: "child",
    postCount: 15,
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "09/11/2026",
    deletedTime: "04:45 PM",
    daysLeft: 3,
  },
  {
    id: 35,
    name: "Sinh hoạt Mục vụ Giáo phận",
    slug: "sinh-hoat-muc-vu",
    parent: "Thời sự",
    level: "child",
    postCount: 9,
    deletedBy: "Phan Văn Đạt",
    deletedAt: "08/11/2026",
    deletedTime: "08:20 AM",
    daysLeft: 2,
  },
  {
    id: 36,
    name: "Kinh Thánh - Giáo lý Đức tin",
    slug: "kinh-thanh-giao-ly",
    parent: "Mục vụ",
    level: "child",
    postCount: 28,
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "07/11/2026",
    deletedTime: "11:35 AM",
    daysLeft: 1,
  },
  {
    id: 37,
    name: "Các giờ kinh phụng vụ",
    slug: "cac-gio-kinh",
    parent: "Phụng vụ",
    level: "child",
    postCount: 41,
    deletedBy: "Trần Minh Quân",
    deletedAt: "06/11/2026",
    deletedTime: "03:10 PM",
    daysLeft: 0,
  },
  {
    id: 38,
    name: "Lịch phụng vụ Giáo phận",
    slug: "lich-phung-vu",
    parent: "Phụng vụ",
    level: "child",
    postCount: 16,
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "05/11/2026",
    deletedTime: "07:50 AM",
    daysLeft: -1,
  },
  {
    id: 39,
    name: "Gương chứng nhân",
    slug: "guong-chung-nhan",
    parent: "Suy niệm",
    level: "child",
    postCount: 7,
    deletedBy: "Phan Văn Đạt",
    deletedAt: "04/11/2026",
    deletedTime: "01:25 PM",
    daysLeft: -2,
  },
  {
    id: 40,
    name: "Thánh ca",
    slug: "thanh-ca",
    parent: "Media",
    level: "child",
    postCount: 11,
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "03/11/2026",
    deletedTime: "05:40 AM",
    daysLeft: -3,
  },
  {
    id: 41,
    name: "Giáo hạt - Giáo xứ",
    slug: "giao-hat-giao-xu",
    level: "parent",
    postCount: 28,
    deletedBy: "Trần Minh Quân",
    deletedAt: "02/11/2026",
    deletedTime: "09:55 PM",
    daysLeft: -5,
  },
  {
    id: 42,
    name: "Giới thiệu",
    slug: "gioi-thieu",
    level: "parent",
    postCount: 12,
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "01/11/2026",
    deletedTime: "06:30 AM",
    daysLeft: -8,
  },
];
