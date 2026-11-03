export const navigation = [
  { label: "HOME", href: "/" },
  {
    label: "GIỚI THIỆU",
    href: "/danh-muc/gioi-thieu",
    subItems: [
      {
        label: "SƠ LƯỢC VỀ GIÁO PHẬN",
        href: "/danh-muc/so-luoc-ve-giao-phan",
      },
      { label: "TỔ CHỨC – ĐIỀU HÀNH", href: "/danh-muc/to-chuc-dieu-hanh" },
      { label: "GIÁM MỤC", href: "/danh-muc/giam-muc", hasChild: true },
      { label: "LINH MỤC", href: "/danh-muc/linh-mục" },
      { label: "CÁC BAN MỤC VỤ GIÁO PHẬN", href: "/danh-muc/cac-ban-muc-vu" },
      { label: "KIM CHỈ NAM MỤC VỤ GIÁO PHẬN", href: "/danh-muc/kim-chi-nam" },
      {
        label: "QUY CHẾ HỘI ĐỒNG MỤC VỤ GIÁO XỨ",
        href: "/danh-muc/quy-che-hdmvgx",
      },
      {
        label: "TRUNG TÂM HÀNH HƯƠNG GIÁO PHẬN",
        href: "/danh-muc/trung-tam-hanh-huong",
      },
    ],
  },
  {
    label: "THỜI SỰ",
    href: "/danh-muc/thoi-su",
    subItems: [
      {
        label: "VĂN PHÒNG TGM - CÁC BAN MỤC VỤ",
        href: "/tin-tuc/van-phong-tgm",
      },
      {
        label: "SINH HOẠT MỤC VỤ GIÁO PHẬN",
        href: "/tin-tuc/sinh-hoat-muc-vu",
      },
      {
        label: "GIÁO HỘI CÔNG GIÁO",
        href: "/tin-tuc/giao-hoi-cong-giao",
      },
    ],
  },
  {
    label: "GIÁO HẠT - GIÁO XỨ",
    href: "/danh-muc/giao-hat-giao-xu",
    subItems: [
      { label: "GIÁO HẠT BỘT ĐÀ", href: "/tin-tuc/giao-hat-bot-da" },
      { label: "GIÁO HẠT CẦU RẦM", href: "/tin-tuc/giao-hat-cau-ram" },
      { label: "GIÁO HẠT VẠN LỘC", href: "/tin-tuc/giao-hat-van-loc" },
      { label: "GIÁO HẠT VÀNG MAI", href: "/tin-tuc/giao-hat-vang-mai" },
      { label: "GIÁO HẠT TRANG NỨA", href: "/tin-tuc/giao-hat-trang-nua" },
      {
        label: "GIÁO HẠT THUẬN NGHĨA",
        href: "/tin-tuc/giao-hat-thuan-nghia",
      },
      { label: "GIÁO HẠT QUY HẬU", href: "/tin-tuc/giao-hat-quy-hau" },
      { label: "GIÁO HẠT NHÂN HÒA", href: "/tin-tuc/giao-hat-nhan-hoa" },
      { label: "GIÁO HẠT ĐÔNG THÁP", href: "/tin-tuc/giao-hat-dong-thap" },
      {
        label: "GIÁO HẠT CHÍNH TÒA XÃ ĐOÀI",
        href: "/tin-tuc/giao-hat-chinh-toa-xa-doai",
      },
      { label: "GIÁO HẠT CỬA LÒ", href: "/tin-tuc/giao-hat-cua-lo" },
      { label: "GIÁO HẠT DỪA LÃNG", href: "/tin-tuc/giao-hat-dua-lang" },
      { label: "GIÁO HẠT BẢO NHAM", href: "/tin-tuc/giao-hat-bao-nham" },
      { label: "GIÁO HẠT HỘI YÊN", href: "/tin-tuc/giao-hat-hoi-yen" },
      { label: "GIÁO HẠT KẺ DỪA", href: "/tin-tuc/giao-hat-ke-dua" },
      { label: "GIÁO HẠT PHỦ QUỲ", href: "/tin-tuc/giao-hat-phu-quy" },
    ],
  },
  {
    label: "MỤC VỤ",
    href: "/danh-muc/muc-vu",
    subItems: [
      { label: "HÔN NHÂN - GIA ĐÌNH", href: "/tin-tuc/hon-nhan-gia-dinh" },
      { label: "TRUYỀN THÔNG XÃ HỘI", href: "/tin-tuc/truyen-thong-xa-hoi" },
      { label: "LOAN BÁO TIN MỪNG", href: "/tin-tuc/loan-bao-tin-mung" },
      {
        label: "VĂN HÓA – NGHỆ THUẬT – THÁNH NHẠC",
        href: "/tin-tuc/van-hoa-nghe-thuat",
      },
      { label: "BÁC ÁI XÃ HỘI – CARITAS", href: "/tin-tuc/bac-ai-xa-hoi" },
      { label: "DÒNG TU – HỘI ĐOÀN", href: "/tin-tuc/dong-tu-hoi-doan" },
      {
        label: "GIÁO DỤC KITÔ GIÁO – CHỦNG VIỆN – ƠN GỌI",
        href: "/tin-tuc/giao-duc-cong-giao",
      },
      {
        label: "KINH THÁN - GIÁO LÝ ĐỨC TIN",
        href: "/tin-tuc/kinh-thanh-giao-ly",
      },
      {
        label: "GIỚI TRẺ - SINH VIÊN - DI DÂN",
        href: "/tin-tuc/gioi-tre-sinh-vien",
      },
    ],
  },
  {
    label: "SUY NIỆM",
    href: "/danh-muc/suy-niem",
    subItems: [
      { label: "SUY TƯ – CHIA SẺ", href: "/tin-tuc/suy-tu-chia-se" },
      { label: "SUY NIỆM HẰNG NGÀY", href: "/tin-tuc/suy-niem-hang-ngay" },
      {
        label: "SUY NIỆM CHÚA NHẬT & LỄ TRỌNG",
        href: "/tin-tuc/suy-niem-chua-nhat",
      },
      { label: "GƯƠNG CHỨNG NHÂN", href: "/tin-tuc/guong-chung-nhan" },
    ],
  },
  {
    label: "PHỤNG VỤ",
    href: "/danh-muc/phung-vu",

    subItems: [
      { label: "CÁC GIỜ KINH PHỤNG VỤ", href: "/danh-muc/cac-gio-kinh" },
      {
        label: "LỊCH PHỤNG VỤ GIÁO PHẬN",
        href: "/danh-muc/lich-phung-vu",
      },
      { label: "THÁNH TRONG NGÀY", href: "/danh-muc/thanh-trong-ngay" },
    ],
  },
  {
    label: "MEDIA",
    href: "/danh-muc/media",
    subItems: [
      { label: "HÌNH ẢNH SINH HOẠT GIÁO PHẬN", href: "/danh-muc/media" },
      { label: "KÊNH YOUTUBE GIÁO PHẬN VINH", href: "/danh-muc/media" },
      { label: "THÁNH CA", href: "/danh-muc/media" },
    ],
  },
];
