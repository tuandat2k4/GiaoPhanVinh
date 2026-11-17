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

export const posts: Post[] = [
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
      "WHĐ (19/10/2026) - Ngài vừa đi vừa cầu nguyện trước Thánh Thể, bởi nếu đứng lại, muối sẽ khiến ngài không thể cầu nguyện.",
    category: "Thời sự",
    author: "Ban Truyền thông",
    date: "19/10/2026",
    time: "14:20",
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
    date: "17/10/2026",
    time: "10:05",
    status: "published",
    views: 5600,
    image: "/tab-4.webp",
  },
  {
    id: 5,
    title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
    excerpt:
      "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    date: "16/10/2026",
    time: "16:40",
    status: "pending",
    views: 3100,
    image: "/tab-5.webp",
  },
  {
    id: 6,
    title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
    excerpt: "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập.",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    date: "19/10/2026",
    time: "07:50",
    status: "draft",
    views: 1800,
    image: "/main-4.webp",
  },
  {
    id: 7,
    title:
      "Hội ngộ Mục vụ Truyền thông 2026 của Ủy ban Truyền thông Xã hội: Ngày làm việc thứ nhất",
    excerpt:
      "Ủy ban Truyền thông Xã hội khai mạc hội ngộ Mục vụ Truyền thông 2026.",
    category: "Phụng vụ",
    author: "Ban Phụng vụ",
    date: "21/10/2026",
    time: "11:30",
    status: "published",
    views: 4400,
    image: "/main-2.webp",
  },
  {
    id: 8,
    title:
      "Liên đoàn Thiếu nhi Thánh Thể Giáo phận Vinh mừng lễ Thánh Gioan Phaolô II – Bổn mạng Liên đoàn",
    excerpt:
      "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
    category: "Phụng vụ",
    author: "Ban Truyền thông",
    date: "20/10/2026",
    time: "15:20",
    status: "published",
    views: 6200,
    image: "/main-3.webp",
  },
  {
    id: 9,
    title:
      "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu",
    excerpt:
      "Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái qua những câu chuyện về cô bé Têrêsa.",
    category: "Suy niệm",
    author: "Ban Suy niệm",
    date: "14/10/2026",
    time: "06:00",
    status: "published",
    views: 2900,
    image: "/tab-13.webp",
  },
  {
    id: 10,
    title:
      "Ghi chú tín lý của Bộ Giáo lý Đức tin về sự cộng tác của Đức Maria trong công trình cứu độ",
    excerpt:
      "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
    category: "Suy niệm",
    author: "Ban Suy niệm",
    date: "13/10/2026",
    time: "06:00",
    status: "published",
    views: 2200,
    image: "/tab-14.webp",
  },
  {
    id: 11,
    title: "Thứ Ba trong Tuần XXVIII Thường niên: Lời Chúa dạy về sự bền chí",
    excerpt:
      "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
    category: "Suy niệm",
    author: "Ban Suy niệm",
    date: "11/10/2026",
    time: "06:00",
    status: "published",
    views: 1500,
    image: "/tab-16.webp",
  },
  {
    id: 12,
    title: "Thánh lễ đặt viên đá góc xây dựng Nhà thờ Giáo họ Con Cuông",
    excerpt:
      "Các giáo họ của Giáo xứ Con Cuông đã quy tụ về dự lễ đặt viên đá góc.",
    category: "Giáo hạt",
    author: "Ban Giáo hạt",
    date: "15/10/2026",
    time: "13:10",
    status: "pending",
    views: 3700,
    image: "/tab-6.webp",
  },
];

// 4 thẻ số liệu ở đầu trang
// export const stats = [
//   {
//     value: "248",
//     label: "Tổng bài viết",
//     trend: "↑ 12%",
//     color: "bg-[#e8f2ff] text-[#367bd2]",
//   },
//   {
//     value: "232",
//     label: "Đã xuất bản",
//     trend: "↑ 8%",
//     color: "bg-[#e4f7ee] text-[#159768]",
//   },
//   {
//     value: "16",
//     label: "Chờ duyệt",
//     trend: "↑ 2%",
//     color: "bg-[#fff2df] text-[#d28a18]",
//   },
//   {
//     value: "12",
//     label: "Chuyên mục",
//     trend: "↑ 1%",
//     color: "bg-[#f0eaff] text-[#8058cb]",
//   },
// ];

// dữ liệu biểu đồ cột 30 ngày
export const chartData = [42, 68, 55, 74, 63, 88, 70, 96, 82, 92, 100, 89];

// 4 bài có lượt xem cao nhất
export const featuredPosts = [...posts]
  .sort((a, b) => b.views - a.views)
  .slice(0, 4);
