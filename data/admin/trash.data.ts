export type TrashedPost = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  deletedBy: string;
  deletedAt: string;
  deletedTime: string;
  daysLeft: number;
};

export const trashStats = [
  { label: "Tổng bài viết đã xóa", value: "48", color: "teal" as const },
  { label: "Chờ xử lý", value: "32", color: "blue" as const },
  { label: "Sắp bị xóa", value: "12", color: "orange" as const },
  { label: "Đã quá hạn", value: "4", color: "red" as const },
];

export const trashedPosts: TrashedPost[] = [
  {
    id: 901,
    title:
      "Giáo xứ Song Ngọc: Đức Cha Phụ tá Phêrô Nguyễn Văn Viên chủ sự thánh lễ ban bí tích Thêm sức",
    excerpt:
      "Đức Giám mục phụ tá đã viếng thăm và chủ sự thánh lễ ban bí tích thêm sức cho 67 em thiếu niên.",
    image: "/tab-4.webp",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    deletedBy: "Phan Văn Đạt",
    deletedAt: "12/11/2026",
    deletedTime: "09:30 AM",
    daysLeft: 20,
  },
  {
    id: 902,
    title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
    excerpt:
      "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
    image: "/tab-5.webp",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "11/11/2026",
    deletedTime: "02:15 PM",
    daysLeft: 18,
  },
  {
    id: 903,
    title: "Thánh lễ đặt viên đá góc xây dựng Nhà thờ Giáo họ Con Cuông",
    excerpt:
      "Các giáo họ của Giáo xứ Con Cuông đã quy tụ về dự lễ đặt viên đá góc xây dựng Nhà thờ.",
    image: "/tab-6.webp",
    category: "Giáo hạt",
    author: "Ban Giáo hạt",
    deletedBy: "Trần Minh Quân",
    deletedAt: "10/11/2026",
    deletedTime: "10:05 AM",
    daysLeft: 5,
  },
  {
    id: 904,
    title: "Văn phòng Tòa Giám mục công bố danh sách các phẩm sắc tuần lễ",
    excerpt:
      "Văn phòng Tòa Giám mục trân trọng công bố về lịch phẩm sắc tuần lễ sắp tới.",
    image: "/tab-7.webp",
    category: "Thời sự",
    author: "Văn phòng TGM",
    deletedBy: "Phan Văn Đạt",
    deletedAt: "09/11/2026",
    deletedTime: "04:45 PM",
    daysLeft: 3,
  },
  {
    id: 905,
    title:
      "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ đăng ký Đại hội Seoul 2027",
    excerpt:
      "Nhân dịp mở đăng ký Đại hội Giới trẻ Thế giới Seoul 2027, Đức Thánh Cha mời gọi người trẻ lên đường.",
    image: "/tab-1.webp",
    category: "Thời sự",
    author: "Ban Truyền thông",
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "08/11/2026",
    deletedTime: "08:20 AM",
    daysLeft: 2,
  },
  {
    id: 906,
    title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
    excerpt:
      "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập trong thánh lễ tạ ơn.",
    image: "/main-4.webp",
    category: "Phụng vụ",
    author: "Ban Phụng vụ",
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "07/11/2026",
    deletedTime: "11:35 AM",
    daysLeft: 1,
  },
  {
    id: 907,
    title: "Hội ngộ Mục vụ Truyền thông 2026: Ngày làm việc thứ nhất",
    excerpt:
      "Ủy ban Truyền thông Xã hội khai mạc hội ngộ Mục vụ Truyền thông 2026.",
    image: "/main-2.webp",
    category: "Phụng vụ",
    author: "Ban Truyền thông",
    deletedBy: "Trần Minh Quân",
    deletedAt: "06/11/2026",
    deletedTime: "03:10 PM",
    daysLeft: 0,
  },
  {
    id: 908,
    title: "Ghi chú tín lý của Bộ Giáo lý Đức tin về sự cộng tác của Đức Maria",
    excerpt:
      "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
    image: "/tab-14.webp",
    category: "Suy niệm",
    author: "Ban Suy niệm",
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "05/11/2026",
    deletedTime: "07:50 AM",
    daysLeft: -1,
  },
  {
    id: 909,
    title: "Ban Mục vụ Từ Thiện Thánh Chúa Vinh báo cáo hoạt động tháng Chín",
    excerpt:
      "Hoạt động trợ giúp người khó khăn trong Giáo phận trong tháng vừa qua.",
    image: "/tab-8.webp",
    category: "Mục vụ",
    author: "Ban Mục vụ",
    deletedBy: "Phan Văn Đạt",
    deletedAt: "04/11/2026",
    deletedTime: "01:25 PM",
    daysLeft: -2,
  },
  {
    id: 910,
    title:
      "Liên đoàn Thiếu nhi Thánh Thể mừng lễ Thánh Gioan Phaolô II – Bổn mạng",
    excerpt:
      "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
    image: "/main-3.webp",
    category: "Phụng vụ",
    author: "Ban Phụng vụ",
    deletedBy: "Nguyễn Thị Hồng",
    deletedAt: "03/11/2026",
    deletedTime: "05:40 AM",
    daysLeft: -3,
  },
  {
    id: 911,
    title: "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa",
    excerpt:
      "Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái mình.",
    image: "/tab-13.webp",
    category: "Suy niệm",
    author: "Ban Suy niệm",
    deletedBy: "Trần Minh Quân",
    deletedAt: "02/11/2026",
    deletedTime: "09:55 PM",
    daysLeft: -5,
  },
  {
    id: 912,
    title: "Đức Cha Phụ tá Phêrô Nguyễn Văn Viên thăm viếng các giáo xứ",
    excerpt:
      "Đức Giám mục phụ tá đã chủ sự thánh lễ trong những ngày cao điểm Tuần chầu lượt.",
    image: "/tab-9.webp",
    category: "Giáo hạt",
    author: "Ban Giáo hạt",
    deletedBy: "Lê Hoàng Nam",
    deletedAt: "01/11/2026",
    deletedTime: "06:30 AM",
    daysLeft: -8,
  },
];
