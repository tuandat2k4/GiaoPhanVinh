export type Post = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  time: string;
  status: "published" | "pending" | "draft";
  views: number;
  image: string;
};

export type PostRow = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  altText: string;
  categoryId: number | null;
  category: string;
  author: string;
  tags: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  date: string;
  time: string;
  status: "published" | "pending" | "draft";
  views: number;
  featured: boolean;
  showHome: boolean;
  allowComment: boolean;
  publishedAt: string | null;
};

export const chartData: number[] = [
  12, 18, 15, 22, 28, 24, 30, 26, 32, 29, 35, 38,
];

export const featuredPosts: Post[] = [
  {
    id: 1,
    title:
      "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ đăng ký tham dự Đại hội Giới trẻ Thế giới Seoul 2027",
    excerpt:
      "Trong sứ điệp video ngày 22/10/2026, Đức Thánh Cha Lêô XIV mời gọi người trẻ lên đường với niềm vui và nhiệt huyết.",
    category: "Thời sự",
    author: "Văn phòng TGM",
    date: "22/10/2026",
    time: "09:30",
    status: "published",
    views: 12500,
    image: "/tab-1.webp",
  },
  {
    id: 2,
    title:
      "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Giáoái Old Roman Catholic truyền chức",
    excerpt:
      "WHĐ (22/10/2026) – Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam.",
    category: "Thời sự",
    author: "Văn phòng TGM",
    date: "22/10/2026",
    time: "08:15",
    status: "published",
    views: 8900,
    image: "/tab-2.webp",
  },
  {
    id: 3,
    title:
      "Ba ngày lênh đênh trên biển: Vị giám mục truyền giáo nối tận cùng trái đất",
    excerpt:
      "WHĐ (19/10/2026) - Ngài vừa vừa cầu nguyện trước Thánh Thể, bởi nếu đứt lại, muốn sẽ khiến Ngài sợ hãi hơn.",
    category: "Thời sự",
    author: "Ban Truyền thông",
    date: "19/10/2026",
    time: "08:15",
    status: "published",
    views: 7200,
    image: "/tab-3.webp",
  },
  {
    id: 4,
    title:
      "Giáo xứ Song Ngọc: Đức Cha Phụ tá Phêrô Nguyễn Văn Viên chủ sự thánh lễ ban bí tích Thêm sức",
    excerpt:
      "Vào lúc 8 giờ ngày 17/10/2026, Đức Giám mục phụ tá đã viếng thăm và chủ sự thánh lễ cho 67 em thiếu niên.",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    date: "18/10/2026",
    time: "09:30",
    status: "published",
    views: 5600,
    image: "/tab-4.webp",
  },
  {
    id: 7,
    title:
      "Hội ngộ Mục vụ Truyền thông 2026 của Ủy ban Truyền thông Xã hội: Ngày làm việc thứ nhất",
    excerpt:
      "Ủy ban Truyền thông Xã hội khai mạch hội ngộ Mục vụ Truyền thông 2026.",
    category: "Phụng vụ",
    author: "Ban Phụng vụ",
    date: "15/10/2026",
    time: "09:30",
    status: "published",
    views: 4400,
    image: "/main-2.webp",
  },
];
