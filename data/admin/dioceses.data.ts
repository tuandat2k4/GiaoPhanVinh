export type Deanery = {
  id: number;
  name: string;
  image: string;
  status: "active" | "hidden";
};

export const deaneries: Deanery[] = [
  { id: 1, name: "Giáo hạt Vinh", image: "/main-1.webp", status: "active" },
  { id: 2, name: "Giáo hạt Cầu Rầm", image: "/main-2.webp", status: "active" },
  { id: 3, name: "Giáo hạt Đô Lương", image: "/main-3.webp", status: "active" },
  { id: 4, name: "Giáo hạt Quy Hậu", image: "/main-4.webp", status: "active" },
  { id: 5, name: "Giáo hạt Trần Phú", image: "/main-5.webp", status: "active" },
  { id: 6, name: "Giáo hạt Xã Đoài", image: "/tab-1.webp", status: "active" },
  { id: 7, name: "Giáo hạt Con Cuông", image: "/tab-2.webp", status: "active" },
  { id: 8, name: "Giáo hạt Hưng Nguyên", image: "", status: "hidden" },
];
