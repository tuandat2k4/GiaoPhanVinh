export type Rank =
  | "Lễ trọng"
  | "Lễ kính"
  | "Lễ nhớ"
  | "Lễ nhớ không bắt buộc"
  | "Ngày thường";

export type Season =
  | "Mùa Vọng"
  | "Mùa Giáng Sinh"
  | "Mùa Chay"
  | "Tam Nhật Vượt Qua"
  | "Mùa Phục Sinh"
  | "Mùa Thường Niên";

export type Color = "Trắng" | "Đỏ" | "Xanh" | "Tím" | "Hồng" | "Đen";

export type Reading = {
  source: string;
  text: string;
};

export type NgayLich = {
  date: string; // yyyy-mm-dd
  name: string;
  rank: Rank;
  season: Season;
  color: Color;
  saint?: string;
  note?: string;
  reading1?: Reading;
  psalm?: Reading;
  reading2?: Reading;
  gospel?: Reading;
};

/* ---------- lựa chọn dùng chung ---------- */

export const seasons: Season[] = [
  "Mùa Vọng",
  "Mùa Giáng Sinh",
  "Mùa Chay",
  "Tam Nhật Vượt Qua",
  "Mùa Phục Sinh",
  "Mùa Thường Niên",
];

export const ranks: Rank[] = [
  "Lễ trọng",
  "Lễ kính",
  "Lễ nhớ",
  "Lễ nhớ không bắt buộc",
  "Ngày thường",
];

export const colors: Color[] = ["Trắng", "Đỏ", "Xanh", "Tím", "Hồng", "Đen"];

/* chấm màu minh họa (KHÁC màu teal của Admin) */
export const colorDot: Record<Color, string> = {
  Trắng: "bg-white border border-gray-300",
  Đỏ: "bg-[#c62828]",
  Xanh: "bg-[#2e7d32]",
  Tím: "bg-[#6a1b9a]",
  Hồng: "bg-[#d81b60]",
  Đen: "bg-[#212121]",
};

/* ---------- số liệu minh họa ---------- */

export const lichStats = [
  {
    title: "Tổng ngày trong năm",
    value: "365",
    desc: "Lịch năm đang xem",
    color: "teal" as const,
  },
  {
    title: "Ngày lễ trọng",
    value: "18",
    desc: "Các ngày lễ trọng",
    color: "red" as const,
  },
  {
    title: "Ngày lễ kính",
    value: "42",
    desc: "Các ngày lễ kính",
    color: "purple" as const,
  },
  {
    title: "Ngày đã có bài đọc",
    value: "320",
    desc: "Thông tin bài đọc đã nhập",
    color: "green" as const,
  },
];

/* ---------- dữ liệu minh họa ----------
   KHÔNG phải lịch phụng vụ chính thức.
   Khi vận hành thật phải thay bằng nguồn đã được Giáo phận xác nhận. */
export const lichDays: NgayLich[] = [
  {
    date: "2026-11-01",
    name: "Thứ Hai tuần XXXII",
    rank: "Ngày thường",
    season: "Mùa Thường Niên",
    color: "Xanh",
    reading1: {
      source: "Rm 8,26-30",
      text: "Đừng lo lắng về điều xấu, hãy luôn vui mừng.",
    },
    psalm: {
      source: "Thi 34,4-7",
      text: "Hãy khen Ngài, Thiên Chúa của chúng ta.",
    },
    gospel: {
      source: "Mt 25,1-13",
      text: "Năm người mẹ trí khôn nhận lễ cướp của Đức Chúa.",
    },
  },
  {
    date: "2026-11-08",
    name: "Thứ Bảy tuần XXXII",
    rank: "Ngày thường",
    season: "Mùa Thường Niên",
    color: "Xanh",
    reading1: {
      source: "Rm 12,1-3",
      text: "Hãy hiến dâng thân xác các bạn như lễ sống.",
    },
    psalm: {
      source: "Thi 101,1-2",
      text: "Lạy Chúa, xin cho con thấy tình Thầy yêu thương.",
    },
    gospel: {
      source: "Mc 13,24-32",
      text: "Con sẽ thấy con người đi trong ánh sáng lớn.",
    },
  },
  {
    date: "2026-11-11",
    name: "Thứ Tư tuần XXXII",
    rank: "Ngày thường",
    season: "Mùa Thường Niên",
    color: "Xanh",
    reading1: {
      source: "Hb 10,19-25",
      text: "Hãy đến gần Thiên Chúa trong tâm hồn thành thật.",
    },
    psalm: { source: "Thi 78,2-6", text: "Chúa đã dạy chúng ta đường lễ." },
    gospel: {
      source: "Lc 17,11-19",
      text: "Có người mười người mắc bệnh phong xa.",
    },
  },
  {
    date: "2026-11-13",
    name: "Thứ Sáu tuần XXXII",
    rank: "Ngày thường",
    season: "Mùa Thường Niên",
    color: "Xanh",
    reading1: {
      source: "Ga 15,1-8",
      text: "Ta là cây nho, Đức Chúa là người trồng cây.",
    },
    psalm: {
      source: "Thi 112,1-3",
      text: "Đức hạnh trong đời sẽ được phúc phòng.",
    },
    gospel: {
      source: "Mc 13,1-9",
      text: "Hãy đi vào thành phố, các bạn sẽ thấy mồi mộ.",
    },
  },
  {
    date: "2026-11-14",
    name: "Thứ Bảy tuần XXXII",
    rank: "Lễ nhớ",
    season: "Mùa Thường Niên",
    color: "Đỏ",
    saint: "Đức Thánh Đa Minhô, Mậu Tử",
    note: "Dữ liệu minh họa.",
    reading1: {
      source: "1 Xa 4,15-19",
      text: "Thương yêu là Đức Chúa đã hiện ra.",
    },
    psalm: {
      source: "Thi 89,20-22",
      text: "Tôi sẽ tôn vinh danh Ngài, lạy Chúa.",
    },
    gospel: {
      source: "Mt 25,31-46",
      text: "Hãy đến gì của Ta, người được chọn trong gia đình Ta.",
    },
  },
  {
    date: "2026-11-15",
    name: "Chủ Nhật XXXII thường niên",
    rank: "Ngày thường",
    season: "Mùa Thường Niên",
    color: "Xanh",
    reading1: {
      source: "Dn 12,1-3",
      text: "Sức mạnh của Thiên Chúa sẽ đến với các ngài.",
    },
    psalm: { source: "Thi 121,1-8", text: "Đức Chúa giữ ngài trong tay Ngài." },
    reading2: {
      source: "1 Th 4,12-13",
      text: "Anh chị em, hãy để ngài yên trong khi chờ đợi.",
    },
    gospel: {
      source: "Mc 13,32-37",
      text: "Hãy canh giữ, vì không biết khi nào Chúa đến.",
    },
  },
  {
    date: "2026-11-22",
    name: "Thứ Hai tuần XXXIII",
    rank: "Lễ nhớ",
    season: "Mùa Thường Niên",
    color: "Đỏ",
    saint: "Đức Thánh Công Đỗ Đức Bình, Mậu Tử",
    note: "Dữ liệu minh họa.",
    reading1: { source: "Xa 3,13-16", text: "Các bạn hãy yêu thương nhau." },
    psalm: { source: "Thi 117,1-2", text: "Hãy khen Chúa, các ngài dân." },
    gospel: {
      source: "Mt 25,1-13",
      text: "Con sẽ thấy con người đi trong ánh sáng lớn.",
    },
  },
  {
    date: "2026-11-25",
    name: "Chúa Giáng Sinh",
    rank: "Lễ trọng",
    season: "Mùa Thường Niên",
    color: "Đỏ",
    saint: "Chúa Giáng Sinh",
    note: "Dữ liệu minh họa.",
    reading1: {
      source: "Is 9,1-3.5-6",
      text: "Một đứa trẻ đã sinh cho chúng ta.",
    },
    psalm: {
      source: "Thi 47,1-2",
      text: "Hãy hát lớn lên, hãy tung hô lên Thiên Chúa.",
    },
    reading2: {
      source: "1 Th 4,12-13",
      text: "Anh chị em, hãy để ngài yên trong khi chờ đợi.",
    },
    gospel: {
      source: "Lc 2,1-14",
      text: "Hôm nay tin mừng cho các ngài vì Đấng Cứu Độ đã sinh ra.",
    },
  },
  {
    date: "2026-12-08",
    name: "Chủ Nhật XXXIV thường niên",
    rank: "Ngày thường",
    season: "Mùa Giáng Sinh",
    color: "Đỏ",
    reading1: {
      source: "Gr 3,16",
      text: "Đức Chúa đã yêu thương chúng ta và chết vì chúng ta.",
    },
    psalm: { source: "Thi 100,2.4-5", text: "Hãy vào cửa của Chúa." },
    reading2: {
      source: "Eph 1,3-14",
      text: "Chúa đã chọn chúng ta trong Đức Chúa Giêsu.",
    },
    gospel: {
      source: "Lc 21,25-36",
      text: "Các con hãy ngẩng đầu lên và nhìn xem.",
    },
  },
  {
    date: "2026-12-25",
    name: "Lễ Giáng Sinh",
    rank: "Lễ trọng",
    season: "Mùa Giáng Sinh",
    color: "Trắng",
    saint: "Chúa Giáng Sinh",
    note: "Dữ liệu minh họa.",
    reading1: {
      source: "Is 62,1-2.9-12",
      text: "Đó là nơi danh dự của Thiên Chúa.",
    },
    psalm: {
      source: "Thi 89,4-5.16-17",
      text: "Đức Chúa đã ban sự sống cho chúng ta.",
    },
    reading2: {
      source: "Pr 24,16-17",
      text: "Đức Chúa làm cho con vững và giữ con trong giaoước.",
    },
    gospel: {
      source: "Lc 2,1-14",
      text: "Hôm nay tin mừng cho các ngài vì Đấng Cứu Độ đã sinh ra.",
    },
  },
];
